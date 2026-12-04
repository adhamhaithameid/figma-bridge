exec(open('gen-shared.py').read())
F = open('f8d-template.txt').read()
js("f8d-more.js", F, DATA)
