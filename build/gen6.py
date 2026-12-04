# gen5: shared prologue from gen.py + f5 template -> f6-more.js
exec(open('gen-shared.py').read())
F5 = open('f6-template.txt').read()
js("f6-more.js", F5, DATA)
