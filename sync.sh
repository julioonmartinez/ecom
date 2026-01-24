#!/bin/bash

# ============================================================================
# 🔄 sync.sh - Skill Context Synchronization Script
# ============================================================================
# Automatically injects skill references into Agent.md files based on scope.
# 
# Usage: ./sync.sh
# ============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Get the script's directory (project root)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_DIR="$SCRIPT_DIR/skills"

# Markers for injection
START_MARKER="<!-- SKILLS-AUTO-INJECT-START -->"
END_MARKER="<!-- SKILLS-AUTO-INJECT-END -->"

# Temp files for collecting skills by scope
TEMP_DIR=$(mktemp -d)
trap "rm -rf $TEMP_DIR" EXIT

# ============================================================================
# Functions
# ============================================================================

log_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

log_success() {
    echo -e "${GREEN}✓${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

log_error() {
    echo -e "${RED}✗${NC} $1"
}

# Get Agent.md path for a scope
get_agent_path() {
    local scope="$1"
    case "$scope" in
        "Root")           echo "$SCRIPT_DIR/Agent.md" ;;
        "UI")             echo "$SCRIPT_DIR/src/lib/presentation/Agent.md" ;;
        "Domain")         echo "$SCRIPT_DIR/src/lib/domain/Agent.md" ;;
        "Application")    echo "$SCRIPT_DIR/src/lib/application/Agent.md" ;;
        "Infrastructure") echo "$SCRIPT_DIR/src/lib/infrastructure/Agent.md" ;;
        *)                echo "" ;;
    esac
}

# Extract metadata value from YAML frontmatter
# Handles Windows line endings (CRLF)
get_metadata() {
    local file="$1"
    local key="$2"
    
    # Convert to lowercase key for case-insensitive match
    # Remove carriage returns and extract value
    cat "$file" | tr -d '\r' | awk -v key="$key" '
        BEGIN { in_front=0; IGNORECASE=1 }
        /^---$/ { 
            if (in_front == 1) exit
            in_front=1
            next 
        }
        in_front == 1 && $0 ~ "^"key":" {
            sub(/^[^:]+:[[:space:]]*/, "")
            gsub(/^["'\''"]|["'\''"]$/, "")
            print
            exit
        }
    '
}

# Remove existing injection block from Agent.md
clean_injection() {
    local agent_file="$1"
    
    if [[ ! -f "$agent_file" ]]; then
        return 0
    fi
    
    # Create temp file without the injection block
    local temp_file=$(mktemp)
    local in_block=0
    
    while IFS= read -r line || [[ -n "$line" ]]; do
        # Remove carriage return if present
        line="${line%$'\r'}"
        
        if [[ "$line" == *"SKILLS-AUTO-INJECT-START"* ]]; then
            in_block=1
            continue
        fi
        if [[ "$line" == *"SKILLS-AUTO-INJECT-END"* ]]; then
            in_block=0
            continue
        fi
        if [[ $in_block -eq 0 ]]; then
            echo "$line" >> "$temp_file"
        fi
    done < "$agent_file"
    
    mv "$temp_file" "$agent_file"
}

# ============================================================================
# Main Script
# ============================================================================

echo ""
echo "🔄 Skill Context Synchronization"
echo "================================="
echo ""

# Check if skills directory exists
if [[ ! -d "$SKILLS_DIR" ]]; then
    log_error "Skills directory not found: $SKILLS_DIR"
    exit 1
fi

# Initialize temp files for each scope
for scope in Root UI Domain Application Infrastructure; do
    touch "$TEMP_DIR/$scope.txt"
done

# Find all SKILL.md files and categorize by scope
while IFS= read -r skill_file; do
    # Skip the index SKILL.md at root of skills folder
    if [[ "$skill_file" == "$SKILLS_DIR/SKILL.md" ]]; then
        continue
    fi
    
    # Extract metadata (cleaning CRLF)
    name=$(get_metadata "$skill_file" "name")
    scope=$(get_metadata "$skill_file" "scope")
    trigger=$(get_metadata "$skill_file" "trigger")
    
    # Default values if not found
    [[ -z "$name" ]] && name=$(basename "$(dirname "$skill_file")")
    [[ -z "$scope" ]] && scope="Root"
    [[ -z "$trigger" ]] && trigger="Manual activation"
    
    # Normalize scope (handle case variations)
    case "${scope,,}" in
        "ui")             scope="UI" ;;
        "root")           scope="Root" ;;
        "domain")         scope="Domain" ;;
        "application")    scope="Application" ;;
        "infrastructure") scope="Infrastructure" ;;
        *)                scope="Root" ;;
    esac
    
    # Get relative path from project root
    rel_path="${skill_file#$SCRIPT_DIR/}"
    
    log_info "Found: $name (Scope: $scope)"
    
    # Write table row to scope temp file
    echo "| **$name** | \`/$rel_path\` | $trigger |" >> "$TEMP_DIR/$scope.txt"
    
done < <(find "$SKILLS_DIR" -name "SKILL.md" -type f 2>/dev/null)

echo ""

# Clean all Agent.md files first
log_info "Cleaning previous injections..."
for scope in Root UI Domain Application Infrastructure; do
    agent_file=$(get_agent_path "$scope")
    if [[ -f "$agent_file" ]]; then
        clean_injection "$agent_file"
        log_info "  Cleaned: $agent_file"
    fi
done

echo ""

# Inject skills into appropriate Agent.md files
log_info "Injecting skills into Agent.md files..."
echo ""

for scope in Root UI Domain Application Infrastructure; do
    agent_file=$(get_agent_path "$scope")
    skill_count=$(wc -l < "$TEMP_DIR/$scope.txt" | tr -d ' ')
    
    if [[ $skill_count -eq 0 ]]; then
        continue
    fi
    
    if [[ ! -f "$agent_file" ]]; then
        log_warning "Agent file not found: $agent_file (scope: $scope)"
        continue
    fi
    
    # Append the injection block
    {
        echo ""
        echo "$START_MARKER"
        echo ""
        echo "## 🎯 Auto-Loaded Skills"
        echo ""
        echo "> These skills are automatically associated with this layer."
        echo "> Injected by \`sync.sh\` - Do not edit manually."
        echo ""
        echo "| Skill | Location | Trigger |"
        echo "|-------|----------|---------|"
        cat "$TEMP_DIR/$scope.txt"
        echo ""
        echo "$END_MARKER"
    } >> "$agent_file"
    
    log_success "Injected $skill_count skill(s) into $agent_file"
done

echo ""
echo "================================="
echo -e "${GREEN}✓ Synchronization complete!${NC}"
echo ""
