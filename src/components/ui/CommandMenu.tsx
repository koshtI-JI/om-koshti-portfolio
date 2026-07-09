import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import { Search, FileText, Mail, Github, Linkedin, Monitor, Moon, Sun, Code2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../hooks/use-theme';

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={() => setOpen(false)}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--card)] shadow-2xl backdrop-blur-3xl p-0 cmdk-dialog">
        <Command label="Global Command Menu" className="flex flex-col h-full w-full bg-transparent">
          <div className="flex items-center border-b border-[var(--border)] px-4">
            <Search className="h-5 w-5 text-[var(--text-muted)] mr-2 shrink-0" />
            <Command.Input 
              autoFocus 
              placeholder="Type a command or search..." 
              className="flex-1 bg-transparent py-5 outline-none placeholder-[var(--text-muted)] text-[var(--text-primary)]"
            />
          </div>
          
          <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-[var(--border)]">
            <Command.Empty className="py-6 text-center text-sm text-[var(--text-muted)]">
              No results found.
            </Command.Empty>
            
            <Command.Group heading="Navigation" className="px-2 py-2 text-xs font-medium text-[var(--text-muted)]">
              <Command.Item 
                onSelect={() => runCommand(() => navigate('/'))}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <Monitor className="h-4 w-4" /> Home
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => navigate('/projects'))}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <Code2 className="h-4 w-4" /> View Projects
              </Command.Item>
            </Command.Group>
            
            <Command.Group heading="Quick Actions" className="px-2 py-2 text-xs font-medium text-[var(--text-muted)]">
              <Command.Item 
                onSelect={() => runCommand(() => window.open('https://drive.google.com/file/d/1E0waKORbB1dOhZ45ZarivWAf5ad7FSCU/view', '_blank'))}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <FileText className="h-4 w-4" /> Download Resume
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => window.location.href = 'mailto:omkoshti8@gmail.com')}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <Mail className="h-4 w-4" /> Email Me
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Social" className="px-2 py-2 text-xs font-medium text-[var(--text-muted)]">
              <Command.Item 
                onSelect={() => runCommand(() => window.open('https://github.com/koshtI-JI', '_blank'))}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <Github className="h-4 w-4" /> GitHub
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => window.open('https://www.linkedin.com/in/om-koshti', '_blank'))}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </Command.Item>
            </Command.Group>
            
            <Command.Group heading="Theme" className="px-2 py-2 text-xs font-medium text-[var(--text-muted)]">
              <Command.Item 
                onSelect={() => runCommand(() => setTheme('light'))}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <Sun className="h-4 w-4" /> Light Mode
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => setTheme('dark'))}
                className="flex items-center gap-2 px-3 py-3 text-sm rounded-lg hover:bg-[var(--brand)] hover:text-white cursor-pointer transition-colors text-[var(--text-primary)] my-1 aria-selected:bg-[var(--brand)] aria-selected:text-white"
              >
                <Moon className="h-4 w-4" /> Dark Mode
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
