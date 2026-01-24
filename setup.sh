#!/bin/bash

# ============================================================================
# 🛠️ setup.sh - AI Agent Skills Installation Script
# ============================================================================
# Copies/symlinks the /skills folder to AI agent configuration directories
# to ensure tools like Cursor, Copilot, and Claude read the skill files.
#
# Usage: ./setup.sh
# ============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m' # No Color

# Get the script's directory (project root)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_DIR="$SCRIPT_DIR/skills"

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

print_header() {
    echo ""
    echo -e "${BOLD}${CYAN}$1${NC}"
    echo "─────────────────────────────────────────"
}

# Check if skills directory exists
check_skills() {
    if [[ ! -d "$SKILLS_DIR" ]]; then
        log_error "Skills directory not found: $SKILLS_DIR"
        exit 1
    fi
}

# Create symlink or copy files
install_skills() {
    local target_dir="$1"
    local agent_name="$2"
    local use_symlink="$3"
    
    # Create parent directory if needed
    mkdir -p "$(dirname "$target_dir")"
    
    if [[ "$use_symlink" == "y" ]]; then
        # Remove existing target if it exists
        if [[ -L "$target_dir" ]] || [[ -d "$target_dir" ]]; then
            rm -rf "$target_dir"
        fi
        
        # Create symlink
        ln -s "$SKILLS_DIR" "$target_dir"
        log_success "Created symlink: $target_dir -> $SKILLS_DIR"
    else
        # Remove existing and copy
        if [[ -d "$target_dir" ]]; then
            rm -rf "$target_dir"
        fi
        
        mkdir -p "$target_dir"
        cp -r "$SKILLS_DIR"/* "$target_dir/"
        log_success "Copied skills to: $target_dir"
    fi
}

# Install for Cursor
install_cursor() {
    local target_dir="$SCRIPT_DIR/.cursor/rules"
    
    print_header "🖱️  Installing for Cursor"
    
    log_info "Target: $target_dir"
    
    read -p "Use symlink for auto-sync? (y/n) [y]: " use_symlink
    use_symlink=${use_symlink:-y}
    
    install_skills "$target_dir" "Cursor" "$use_symlink"
    
    # Create .cursorrules file if it doesn't exist
    local cursorrules="$SCRIPT_DIR/.cursorrules"
    if [[ ! -f "$cursorrules" ]]; then
        cat > "$cursorrules" << 'EOF'
# Cursor Rules for La Nutria Project

## Skills Location
All skills are located in `.cursor/rules/` directory.
Before any task, load the relevant skill file.

## Auto-Load Instructions
- When editing .svelte files: Load `.cursor/rules/SvelteKit/SKILL.md`
- When editing CSS: Load `.cursor/rules/CodeStyle/SKILL.md`
- When committing: Load `.cursor/rules/GitWorkflow/SKILL.md`

## Project Context
Always read `Agent.md` at the relevant layer for context.
EOF
        log_success "Created .cursorrules file"
    fi
    
    echo ""
}

# Install for GitHub Copilot
install_copilot() {
    local target_dir="$SCRIPT_DIR/.github/copilot-instructions"
    
    print_header "🤖 Installing for GitHub Copilot"
    
    log_info "Target: $target_dir"
    
    read -p "Use symlink for auto-sync? (y/n) [y]: " use_symlink
    use_symlink=${use_symlink:-y}
    
    install_skills "$target_dir" "Copilot" "$use_symlink"
    
    # Create main copilot instructions file
    local copilot_md="$SCRIPT_DIR/.github/copilot-instructions.md"
    if [[ ! -f "$copilot_md" ]]; then
        cat > "$copilot_md" << 'EOF'
# GitHub Copilot Instructions for La Nutria

## Project Context
This is a SvelteKit 2 + Svelte 5 PWA project using Clean Architecture.

## Skills
Load skills from `.github/copilot-instructions/` before each task:
- **SvelteKit/SKILL.md** - Svelte 5 Runes and patterns
- **CodeStyle/SKILL.md** - CSS and TypeScript conventions
- **TechStack/SKILL.md** - Architecture and dependencies
- **GitWorkflow/SKILL.md** - Git conventions

## Key Rules
1. Use Svelte 5 Runes ($state, $derived, $props)
2. NO deprecated stores (writable, derived)
3. Pure CSS with design tokens
4. English code, Spanish UI
5. Follow Clean Architecture layers
EOF
        log_success "Created .github/copilot-instructions.md"
    fi
    
    echo ""
}

# Install for Claude
install_claude() {
    local target_dir="$SCRIPT_DIR/.claude/skills"
    
    print_header "🧠 Installing for Claude"
    
    log_info "Target: $target_dir"
    
    read -p "Use symlink for auto-sync? (y/n) [y]: " use_symlink
    use_symlink=${use_symlink:-y}
    
    install_skills "$target_dir" "Claude" "$use_symlink"
    
    # Create CLAUDE.md project file if it doesn't exist
    local claude_md="$SCRIPT_DIR/CLAUDE.md"
    if [[ ! -f "$claude_md" ]]; then
        cat > "$claude_md" << 'EOF'
# CLAUDE.md - Project Instructions

## Project: La Nutria PWA
Premium meats e-commerce with SvelteKit 2 + Svelte 5

## Skills Location
Skills are in `.claude/skills/`. Load before each task:

| Skill | When to Load |
|-------|--------------|
| SvelteKit/SKILL.md | Editing .svelte files or routes |
| CodeStyle/SKILL.md | Writing CSS or TypeScript |
| TechStack/SKILL.md | Architecture decisions |
| GitWorkflow/SKILL.md | Git operations |

## Entry Points
- `/Agent.md` - Main project context
- `/src/lib/presentation/Agent.md` - UI context
- `/src/lib/domain/Agent.md` - Domain context

## Quick Rules
- Svelte 5 Runes ONLY ($state, $derived, $props)
- Pure CSS with vars (no Tailwind)
- English code, Spanish UI
- Clean Architecture: Domain ← Application ← Infrastructure
EOF
        log_success "Created CLAUDE.md file"
    fi
    
    echo ""
}

# Install for all agents
install_all() {
    print_header "📦 Installing for ALL Agents"
    
    read -p "Use symlinks for auto-sync? (y/n) [y]: " use_symlink
    use_symlink=${use_symlink:-y}
    
    # Cursor
    local cursor_dir="$SCRIPT_DIR/.cursor/rules"
    mkdir -p "$(dirname "$cursor_dir")"
    install_skills "$cursor_dir" "Cursor" "$use_symlink"
    
    # Copilot
    local copilot_dir="$SCRIPT_DIR/.github/copilot-instructions"
    install_skills "$copilot_dir" "Copilot" "$use_symlink"
    
    # Claude
    local claude_dir="$SCRIPT_DIR/.claude/skills"
    install_skills "$claude_dir" "Claude" "$use_symlink"
    
    # Create instruction files
    log_info "Creating instruction files..."
    
    # .cursorrules
    cat > "$SCRIPT_DIR/.cursorrules" << 'EOF'
# Cursor Rules - La Nutria
Skills in `.cursor/rules/`. Load SvelteKit/SKILL.md for .svelte files.
Read Agent.md for context. Use Svelte 5 Runes, Pure CSS, Clean Architecture.
EOF
    
    # copilot-instructions.md
    cat > "$SCRIPT_DIR/.github/copilot-instructions.md" << 'EOF'
# Copilot Instructions - La Nutria
Skills in `.github/copilot-instructions/`. Load relevant SKILL.md before tasks.
Use Svelte 5 Runes ($state, $derived), Pure CSS, Clean Architecture.
EOF
    
    # CLAUDE.md
    cat > "$SCRIPT_DIR/CLAUDE.md" << 'EOF'
# La Nutria - Claude Instructions
Skills in `.claude/skills/`. Entry point: `/Agent.md`.
Stack: SvelteKit 2 + Svelte 5 Runes + Pure CSS + Clean Architecture.
EOF
    
    log_success "Created all instruction files"
    echo ""
}

# ============================================================================
# Main Menu
# ============================================================================

main() {
    echo ""
    echo -e "${BOLD}${CYAN}🛠️  AI Agent Skills Setup${NC}"
    echo "================================="
    echo ""
    echo "This script will install skills for your AI coding assistant."
    echo ""
    
    check_skills
    
    echo "Select which agent to configure:"
    echo ""
    echo "  1) Cursor        (.cursor/rules/)"
    echo "  2) GitHub Copilot (.github/copilot-instructions/)"
    echo "  3) Claude        (.claude/skills/)"
    echo "  4) All agents"
    echo "  5) Exit"
    echo ""
    
    read -p "Enter choice [1-5]: " choice
    
    case $choice in
        1) install_cursor ;;
        2) install_copilot ;;
        3) install_claude ;;
        4) install_all ;;
        5) 
            echo ""
            log_info "Exiting..."
            exit 0 
            ;;
        *)
            log_error "Invalid choice"
            exit 1
            ;;
    esac
    
    echo "================================="
    echo -e "${GREEN}✓ Setup complete!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Run ./sync.sh to inject skills into Agent.md files"
    echo "  2. Restart your AI agent/editor"
    echo "  3. Test by asking the agent to load a skill"
    echo ""
}

# Run main
main "$@"
