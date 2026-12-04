// the live region guesses from these whether the terminal reflows, so the tests must not depend on the terminal that runs them
process.env.TERM = 'xterm-256color'
delete process.env.TMUX
delete process.env.STY
delete process.env.XTERM_VERSION

process.stdout.isTTY = true
process.stdout.hasColors = (): boolean => false
