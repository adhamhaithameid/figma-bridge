exec(open('gen-shared.py').read())
F = open('f9-template.txt').read()
js("f9-more.js", F, DATA)
