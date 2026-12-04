# gen5: shared prologue from gen.py + f5 template -> f5-more.js
exec(open('gen-shared.py').read())
F5 = open('f5-template.txt').read()
js("f5-more.js", F5, DATA)
