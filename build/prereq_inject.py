import sys
c=sys.argv[1]; p=f'/home/claude/linguaviva/lessons/{c}/index.html'; s=open(p).read()
if 'llPrereqAuto' in s.split('</style>')[-1] and '/* "Before you start" fox pop-up' in s: print('already'); sys.exit()
css=open('/home/claude/build/prereq.css').read(); js=open('/home/claude/build/prereq.js').read()
i=s.index('</style>'); s=s[:i]+css+s[i:]
j=s.rindex('</body>'); s=s[:j]+'<script>\n'+js+f'\nllPrereqAuto("{c}");\n</script>\n'+s[j:]
open(p,'w').write(s); print('prereq injected',c)
