exec(open('gen-shared.py').read())
F = open('f8c-template.txt').read()
js("f8c-more.js", F, DATA)
