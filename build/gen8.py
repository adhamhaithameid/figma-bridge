exec(open('gen-shared.py').read())
F = open('f8-template.txt').read()
js("f8-more.js", F, DATA)
