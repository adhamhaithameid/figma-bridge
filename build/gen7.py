exec(open('gen-shared.py').read())
F = open('f7-template.txt').read()
js("f7-more.js", F, DATA)
