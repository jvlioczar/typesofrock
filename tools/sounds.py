"""Base sonora de cada gênero: andamento, compasso, bateria, baixo, harmonia e instrumentos típicos.
São padrões idiomáticos do estilo, escritos para o site. Nenhum trecho é transcrição de música existente.

S(id, bpm, progressão, bateria, faixas, opções)
  progressão: um acorde por compasso, em semitons acima da tônica + tipo
      (nada = maior, m menor, d sétima, j sétima maior, n menor com sétima, s sus4, g sus2, p quinta). "0,7" divide o compasso.
  bateria: "peça padrão; peça padrão". x normal, X acento, o fraco. Padrão curto se repete; [..]n repete o trecho.
      k bumbo, s caixa, h chimbal, H chimbal aberto, r condução, c prato, t tom, m tom médio, f surdo, p palmas, q pandeirola,
      v ganzá, w cowbell, l claves, g conga aguda, j conga grave, i aro, a metal, z scratch, y triângulo, u queda grave
  faixas: "instrumento[*volume][=compassos][~] notas". =1100 toca só nos compassos marcados; ~ ignora a progressão.
      nota = semitons sobre o acorde, ou a b c d e f (tônica, terça, quinta e oitavas), ou C (acorde), "-" pausa; /n duração em passos.
      p quinta, b v w quinta/sexta/sétima do boogie, o oitava, x abafada, t palhetada contínua, k raspada, l puxada, < cresce, z trítono, y semitom
  opções: g passos por tempo (4; 3 = tercina), b passos por compasso, key nota MIDI da tônica, kit, dr distorção,
      rv reverberação, ec eco [passos, volta, volume], mod chorus, sw suingue, hp corta graves da guitarra
"""
SOUNDS = {}


def S(id, bpm, pr, bateria, tr, /, **o):
    assert id not in SOUNDS, id
    SOUNDS[id] = dict(bpm=bpm, pr=pr, d=bateria, t=tr, **o)


TWELVE = "0d 0d 0d 0d 5d 5d 0d 0d 7d 5d 0d 7d"

# ---------- raízes ----------
S("blues", 76, "0d 5d 0d 0d 5d 5d 0d 0d 7d 5d 0d 7d", "k x.....x..x..; s ...x.....x..; h x.xx.xx.xx.x",
  ["cl 0b/2 0b 0v/2 0v 0b/2 0b 0v/2 0v", "up a/3 b/3 c/3 9/3", "ld*.8=01~ 15l/2 12 10/2 12/4 -/3", "hm*.7=10~ -/6 10l/3 7/3"], g=3, key=40, kit="soft", dr=3, rv=.25)
S("gospel", 112, "0 0d 5 5m 0 7d 0,5 0", "k x.....x.....; p ...X.....X..; q x.xx.xx.xx.x",
  ["pn C/2 C - C C C/2 C - C C", "og*.8 C/12", "ch*1.5=0101 -/3 C/3 C/2 C/4", "bs a/3 b/3 c/3 9/3"], g=3, key=41, kit="soft", rv=.45)
S("country", 116, "0 0 5 0 0 0 7d 0", "k x.......x.......; s oooXoooXoooXoooX",
  ["up a/4 -/4 -5/4 -/4", "ac -/4 C/2 C/2 -/4 C/2 C/2", "ps*.9=1010 e/6 f/6 e/4", "vl*.8=0101 d/2 e/2 f/4 e/2 d/2 c/4"], key=43, kit="soft", rv=.18)
S("folk", 96, "0 9m 5 7 0 5 7 0", "",
  ["ac a/4 c/4 a/4 c/4", "ac*.8 -/2 e/2 f/2 d/2 -/2 f e d/4", "hm*.8=0011 f/6 e/2 d/8"], key=43, rv=.12)
S("rnb", 144, TWELVE, "k x..x..x..x..; s ...X.....X..; r x..x.xx..x.x",
  ["up a/3 b/3 c/3 9/3", "pn 0/2 4 7/2 9 10/2 9 7/2 4", "pn*.7 -/3 12d/2 12d -/3 12d/3", "sx=01 0/2 3 4/2 7 9/3 7/3"], g=3, key=46, rv=.2)
S("classical-music", 84, "0m 5m 10 3 8 2m 7d 0m", "",
  ["vl*.9 d c d e d c b c d e f e d c b a", "ce a/8 c/8", "pd*.7 C/16", "vl*.6 f/8 e/8"], key=45, rv=.6)

# ---------- anos 50 e 60 ----------
S("rock-n-roll", 172, TWELVE, "k x.......x.x.....; s ....X.......X...; r x.x.x.x.x.x.x.x.",
  ["gt 0b/2 0b/2 0v/2 0v/2 0w/2 0w/2 0v/2 0v/2", "pn*.9 [12M/2]8", "up a/4 b/4 c/4 9/4", "sx*.7=0011 7/4 9/2 7/2 4/2 7/2 -/4"], key=45, dr=3, rv=.22)
S("rockabilly", 180, "0d 0d 0d 0d 5d 5d 0d 0d 7d 7d 0d 0d", "i ..x...x...x...x.; s o.o.X.o.o.o.X.oo",
  ["up a/4 c/4 9/4 c/4", "cl a/2 e/2 c/2 f/2 a/2 e/2 c/2 d/2", "cl*.7=0001~ 15l/2 16/2 12/2 10/2 7/4 -/4"], key=40, kit="soft", dr=2, rv=.1, ec=[2, .15, .5])
S("surf", 164, "0 0 0 0 5m 5m 0 0", "k x.....x.x.......; s ....X.x.....X...; r x.x.x.x.x.x.x.x.",
  ["cl*1.2~ 12t/4 13t/2 16t/2 17t/4 16t/2 13t/2 12t/6 10t/2 8t/2 7t/6", "cl*.5 -/4 C/2 C/2 -/4 C/4", "bs [a/2]8"], key=40, dr=2, rv=.85)
S("beat", 148, "0 4m 5 7 0 9m 2m 7", "k x...x.x.x...x...; s ....X.......X...; H o.o.o.o.o.o.o.o.; p ....x.x.....x...",
  ["cl C/4 C/2 C/2 C/2 C/2 C/4", "cl*.7 -/8 f/2 e/2 d/4", "bs a/4 a/2 c/2 d/4 c/4", "ch*1.1=0011 C/16"], key=40, dr=2, rv=.18)
S("garage-rock", 156, "0,5 7,5", "k x...x...x...x...; s ....X.x.....X...; q x.x.x.x.x.x.x.x.; f x.......x.......",
  ["gt C/2 C/2 C/2 C/2 C/2 C/2 C/2 C/2", "fa a/2 e/2 c/2 e/2 a/2 e/2 c/2 e/2", "bs a/4 c/4 a/4 c/4"], key=45, kit="lofi", dr=8, rv=.35)
S("pop-rock", 122, "0 9m 2m 7", "k x.....x.x.......; s ....X.......X...; h x.x.x.x.x.x.x.x.; p ............x...",
  ["cl C/4 C/2 C/4 C/2 C/4", "pn*.8 C/4 C/4 C/4 C/4", "bs a/6 a/2 c/4 b/4", "vo*.5=0011 f/4 e/4 d/8"], key=43, dr=3, rv=.2)
S("baroque-pop", 104, "0 7 9m 4m 5 0 5 7", "k x.......x.......; q ....x.......x...",
  ["hp a c d e f e d c a c d e f e d c", "ce a/8 c/8", "pd C/16", "fh*1.1=0011 f/8 e/4 d/4"], key=48, kit="soft", rv=.4)
S("folk-rock", 112, "0 5 0 7 5 7 0 0", "k x.....x.x.......; s ....x.......x...; q x.xxx.xxx.xxx.xx",
  ["tw a/2 c/2 d/2 e/2 f/2 e/2 d/2 c/2", "ac*.7 C/4 C/2 C/4 C C C/4", "bs a/6 c/2 a/8", "ch*.9=0011 C/16"], key=38, kit="soft", dr=1, rv=.25)
S("psychedelic-rock", 96, "0d 0d 10 0d", "k x..x....x.x.....; s ....x.......x..o; t ......x.........; f ..............xx; q x.x.x.x.x.x.x.x.",
  ["si~ 12/2 14 16/2 17 19/3 22 19/2 17/2 16/2", "gt*.6 0p</16", "og*.7 C/16", "bs a/3 a a/2 10/2 a/4 c/4"], key=38, dr=7, rv=.5, ec=[3, .45, .4], mod=1)
S("art-rock", 100, "0m 11 10 9m 8 7 5m 7", "k x.......x.x.....; s ........X.......; t ....x.x.........; f ............x.x.",
  ["pn a/2 c/2 e/2 c/2 f/2 c/2 e/2 c/2", "pd C/16", "sx*.6=0011 e/6 f/2 e/8", "bs a/12 c/4", "gt*.5=0001 0p/16"], key=45, dr=5, rv=.45)
S("proto-punk", 148, "0p 0p 3p 5p", "k x...x...x...x...; s x...X...x...X...; f x.x.x.x.x.x.x.x.; q x.x.x.x.x.x.x.x.",
  ["gt 0p/2 0p/2 0p/2 0p/2 0p/2 0p/2 -2p/2 0p/2", "pn*.8~ [24/2]8", "bs [a/2]8", "fb*.5=0001~ 19/16"], key=45, kit="lofi", dr=9, rv=.3)
S("blues-rock", 104, TWELVE, "k x..x.xx..x..; s ...X.....X..; r x.xx.xx.xx.x",
  ["gt 0b/2 0b 3/2 4 0b/2 0b 10/2 7", "bs a/2 a 3/2 4 c/2 c 10/2 c", "ld=0011~ 15l/2 12 10/2 12 15l/3 12/3"], g=3, key=45, dr=6, rv=.25)
S("classic-rock", 118, "0 10 5 0", "k x.....x.x.x.....; s ....X.......X...; H x...x...x...x...; w x...x...x...x...",
  ["gt C/3 C -/2 0s/2 C/4 -/2 C/2", "og*.8 C/16", "bs a/3 a -/2 a/2 a/4 c/2 a/2", "ld*.7=0001~ 7l/2 9/2 12/4 9/2 7/2 4/4"], key=45, dr=5, rv=.25)
S("jazz-rock", 126, "0n 0n 3n 1j", "k x..x......x..x..; s ...oX..o.o.oX..o; r x.xxx.xxx.xxx.xx; H ..............x.",
  ["ep -/3 C/3 -/4 C/2 -/4", "bs a - a 10 -/2 12 10 -/2 7 a 3 5 7 10", "ld=0011~ 0 2 3 5 7 9 10 12 14 12 10 9 7 5 3 2"], key=40, dr=4, rv=.2)
S("space-rock", 112, "0p 0p 10p 0p", "k x.x.x.x.x.x.x.x.; s ....x.......x...; r x...x...x...x...",
  ["gt [0p/2]8", "bs [a a a d]4", "th~ 12</16 24/16", "sy*.5~ 12 19 24 19 15 19 24 27"], key=38, dr=6, rv=.6, ec=[3, .6, .55], mod=1)
S("tropicalia", 112, "0d 10 0d 5", "k x..x....x..x....; y ooXoooXoooXoooXo; s ......x.......x.; v x.xxx.xxx.xxx.xx",
  ["ac C/3 C/3 C/2 C/3 C/3 C/2", "gt*.7=1010~ 12 14 16 18/2 16 14/2 16/2 14 12 10/2 12/2", "pd=0101 C/8 C/8", "bs a/3 a/5 c/3 a/5"], key=45, kit="soft", dr=7, rv=.25)
S("krautrock", 132, "0g 0g 0g 0g", "k x.x...x.x.x...x.; s ....x.......x...; h x.x.x.x.x.x.x.x.",
  ["cl [0/2 7/2 0/2 7/2]2", "bs [a/2]8", "og*.7~ 12o/32", "sq*.6~ 12 19 24 12 26 19 12 24 19 12"], key=45, dr=3, rv=.35, ec=[3, .5, .4])
S("progressive-rock", 116, "0m 8 10 5", "k x...x.....x...; s ......X.....X.; r x.x.x.x.x.x.x.; t ..........x...",
  ["og a/2 c/2 d/2 e/2 d/2 c/2 b/2", "bs a/4 d/2 a/4 c/2 a/2", "me=0101 C/14", "sy*.8=0011~ 24/4 22/2 19/2 20/2 19/2 15/2"], b=14, key=40, dr=4, rv=.35)
S("funk-rock", 102, "0d 0d 0d 5d", "k X..x......x..x..; s ...oX..o.o..X..o; h xxxxxxxxxxxxxxxx",
  ["sl 0/2 - 12 - 10 12 - 0/2 - 12 3 4 - 12", "wa Ck Ck C Ck -/2 C Ck Ck Ck C - Ck C Ck Ck", "gt*.6=0001 0p/2 -/2 3p/2 5p/2 -/4 4p/2 5p/2"], key=40, dr=6, rv=.12)
S("hard-rock", 126, "0p 0p 0p 5p", "k x...x..xx.x.....; s ....X.......X...; H x...x...x...x...; c X...............",
  ["gt 0p/2 -/2 0p/2 3p/2 -/2 5p/2 3p/2 0p/2", "bs a/2 -/2 a/2 3/2 -/2 5/2 3/2 a/2", "ld*.8=0001~ 15l/2 12/2 10/2 12/2 7/8"], key=45, dr=8, rv=.28)
S("country-rock", 116, "0 5 0 7 0 5 7 0", "k x.....x.x.......; s ....X.......X...; h x.x.x.x.x.x.x.x.",
  ["ac C/2 C C C/2 C C C/2 C C C/2 C C", "ps f/4 e/4 f/8", "bs a/4 -/4 c/4 -/4", "ch*.8=0011 C/16"], key=43, kit="soft", dr=3, rv=.22)
S("latin-rock", 120, "0n 5d", "k x.......x.......; l x..x..x.....x.x...x...x...x.....; w x...x...x...x...; g ..x....x..x....x; j ......xx......xx; s ....o.......o..o",
  ["og a - C - - C - C - C - C C - C -", "bs -/3 a/3 c/2 -/3 a/3 d/2", "ld=0011~ 10l/6 7/2 9/4 7/2 5/2 3/2 5/2 0/12"], key=45, dr=5, rv=.3)
S("southern-rock", 112, "0 0 5 0 10 5 0 0", "k x..x..x...x.....; s ....X.......X...; h x.x.x.x.x.x.x.x.",
  ["gt C/3 - 0/2 2/2 4/2 C/4 -/2", "pn*.8 -/2 e/2 d/2 e/2 -/2 f/2 e/2 d/2", "ld=0011 4l/2 7/2 9/4 7/2 4/6", "ld*.7=0011 7l/2 11/2 12/4 11/2 7/6", "bs a/3 a/3 c/2 a/4 9/2 c/2"], key=43, dr=5, rv=.22)
S("heavy-metal", 116, "0p 0p 0p 0p", "k x..xx...x..xx...; s ....X.......X...; r x...x...x...x...",
  ["gt 0x 0x 0p/2 3p/2 0x 0x 5p/2 6p/2 5p/2 3p/2 0x 0x 0p/2 3p/2 0x 0x 1p/4 0p/4", "bs [a a a/2]4", "ld*.8=0001~ 12t/4 15t/4 18t/4 17t/4"], key=40, dr=9, rv=.25)
S("glam-rock", 128, "0 0 5 0 7 5 0 0", "k x..x..x..x..; f x.xx.xx.xx.x; s ...X.....X..; p ...X.....X..",
  ["gt 0b/2 0b 0v/2 0v 0b/2 0b 0w/2 0v", "bs a/3 a/3 a/3 a/3", "vo*1.1=0001 C/3 -/3 C/3 -/3", "sx*.6 a/3 c/3 a/3 c/3"], g=3, key=45, kit="big", dr=6, rv=.35)
S("soft-rock", 84, "0j 9n 2n 7d", "k x......xx.......; i ....x.......x...; v xoxoxoxoxoxoxoxo",
  ["ep C/6 C/2 C/8", "ac*.6 a c d e f e d c a c d e f e d c", "bs a/6 c/2 d/6 c/2", "pd*.6=0011 C/16"], key=43, kit="soft", dr=1, rv=.35)

# ---------- anos 70 ----------
S("pub-rock", 156, "0d 0d 5d 0d", "k x...x.x.x...x.x.; s ....X.......X...; h x.x.x.x.x.x.x.x.",
  ["gt Ck Ck C Ck Ck C Ck C Ck Ck C Ck Ck C Ck C", "hm=0101~ 10l/2 7/2 10/2 12/2 10/2 7/2 5/2 3/2", "bs a/2 a/2 b/2 c/2 9/2 c/2 b/2 a/2"], key=45, kit="dry", dr=4, rv=.06)
S("power-pop", 142, "0 5 9m 7", "k x.....x.x.x.....; s ....X.......X...; H x.x.x.x.x.x.x.x.; p ....x..x....x...",
  ["gt C/2 C/2 C/2 C/2 C/2 0s/2 C/2 C/2", "tw*.7 e/2 f/2 e/2 d/2 e/2 f/2 e/2 c/2", "bs [a/2]6 b/2 c/2", "ch*1.1=0011 C/8 C/8"], key=45, dr=5, rv=.18)
S("heartland-rock", 122, "0 0 5 5 9m 5 0 7", "k x...x...x...x...; s ....X.......X...; h xxxxxxxxxxxxxxxx",
  ["gt*.8 C/6 C/2 C/8", "pn 12M/2 -/2 12M/2 12M/2 -/2 12M/2 12M/2 -/2", "og*.8 C/16", "bs [a/2]8", "sx*.7=0011 f/6 e/2 d/8"], key=43, kit="big", dr=4, rv=.35)
S("arena-rock", 116, "0 7 9m 5", "k x.......x.x.....; s ....X.......X...; r x...x...x...x...; c X...............",
  ["gt C/16", "pn a/2 c/2 d/2 e/2 d/2 c/2 d/2 c/2", "pd C/16", "bs a/6 a/2 a/8", "vo*1.2=0011 f/4 e/4 d/8", "ld*.7=0011 7/6 9/2 12/8"], key=43, kit="big", dr=6, rv=.7)
S("punk-rock", 184, "0p 0p 5p 7p", "k x...x.x.x...x.x.; s ....X.......X...; h x.x.x.x.x.x.x.x.; c X...............",
  ["gt [0p/2]8", "bs [a/2]8"], key=45, kit="dry", dr=8, rv=.08)
S("nwobhm", 152, "0m 8 10 0m", "k x.xxx.xxx.xxx.xx; s ....X.......X...; r x...x...x...x...",
  ["gt [0x/2 0x 0x]3 0p/4", "ld=0011~ 0/2 2/2 3/4 7/2 5/2 3/4", "ld=0011~ 3/2 5/2 7/4 10/2 8/2 7/4", "bs [a/2 a a]4"], key=40, dr=7, rv=.25)
S("post-punk", 132, "0m 0m 8 10", "k x...x...x...x...; s ....X.......X...; h xxx.xxx.xxx.xxx.; t ..............x.",
  ["bs*1.3 12/2 12 12 15/2 12/2 14/2 10/2 12 10 7/2", "cl -/2 Ck C -/4 e/2 d/2 -/4", "sy*.35=0011 C/16"], key=40, kit="dry", dr=3, rv=.3, mod=1)
S("new-wave", 140, "0 5 2m 7", "k x...x...x...x...; s ....X.......X...; h ..x...x...x...x.; p ....x.......x...",
  ["cl -/2 Ck C -/2 Ck C -/2 Ck C -/2 Ck C", "sq 24/2 26/2 28/2 24/2 31/4 28/4", "sb a/2 a/2 d/2 a/2 a/2 a/2 d/2 c/2"], key=43, kit="el", dr=2, rv=.15, mod=1)
S("industrial", 120, "0p 0p 0p 0p", "k X...x...X..xx...; a ....X.......X..x; s ............X...; h xoxoxoxoxoxoxoxo",
  ["sb [0 0 12 0 1 0 0 12]2", "ns*.8 -/4 0/2 -/6 0/4", "fb*.5~ 6/32", "gt*.6=0101 [0x 0x - 1y/2 - 0x 0x]2"], key=36, kit="ind", dr=9, rv=.35)
S("synth-pop", 122, "9m 5 7 4m", "k x...x...x...x...; p ....X.......X...; h ..x...x...x...x.; H ..............x.",
  ["sb a a d a a d a a a a d a a d a d", "sq a c d e d c d e f e d c d e d c", "pd C/16", "sy*.6=0011 f/6 e/2 d/4 e/4"], key=40, kit="el", rv=.35)
S("dance-punk", 126, "0m 0m 3 5", "k x...x...x...x...; s ....X.......X...; H ..x...x...x...x.; w x..x..x...x..x..; h x.xxx.xxx.xxx.xx",
  ["bs a/2 d d a/2 d d a/2 d d 10/2 12 12", "gt*.8 Ck C - Ck - C Ck - C - Ck C -/2 C Ck", "ns*.25=0001 0</16"], key=40, kit="dry", dr=5, rv=.12)
S("neo-psychedelia", 106, "0j 5j 0j 10", "k x..x..x...x.....; s ....X..o....X...; q xoxoxoxoxoxoxoxo; v x.x.x.x.x.x.x.x.",
  ["cl a/2 c/2 e/2 d/2 f/2 e/2 d/2 c/2", "og C/16", "me*.8=0101 f</8 e/8", "sy*.4=0011~ 24l/8 23l/8", "bs a/3 a c/4 d/3 c c/2 b/2"], key=41, dr=3, rv=.7, ec=[3, .5, .5], mod=2)
S("street-punk", 168, "0 0 5 7", "k x...x...x...x...; s ....X.......X...; h x.x.x.x.x.x.x.x.; p x...x...x.x.x...",
  ["gt C/4 C/2 C/2 C/2 C/2 C/4", "bs a/2 a/2 c/2 a/2 9/2 c/2 b/2 c/2", "vo*1.6=0011 C/3 - C/3 -/5 C/2 -/2"], key=43, kit="dry", dr=6, rv=.12)
S("psychobilly", 192, "0m 0m 5m 0m 7d 5m 0m 7d", "i x.xxx.xxx.xxx.xx; k x...x...x...x...; s ..X...X...X...X.",
  ["up a/4 c/4 a/4 -5/4", "gt~ 12/2 15/2 14/2 12/2 11/2 12/2 7/4", "cl*.7 -/2 Ck/2 -/2 C/2 -/2 Ck/2 -/2 C/2"], key=40, dr=6, rv=.6, ec=[2, .2, .4])
S("speed-metal", 200, "0m 10 8 7", "k xxxxxxxxxxxxxxxx; s ....X.......X...; r x.x.x.x.x.x.x.x.",
  ["gt 0x 0x 7/2 0x 0x 8/2 0x 0x 7/2 5/2 3/2", "bs [a a]8", "ld=0001~ 12 14 15 17 19 17 15 14 12 11 12 14 15 14 12 11"], key=40, dr=9, rv=.2)

# ---------- punk, metal e anos 80 ----------
S("hardcore", 208, "0p 0p 3p 1p", "k x...x...x...x...; s ..X...X...X...X.; h x.x.x.x.x.x.x.x.; c X...............",
  ["gt 0p 0p 0p 0p 0p 0p 0p 0p 0p 0p 0p 0p 5p 5p 6p 6p", "bs [a]16", "vo*1.2=0001 0/2 -/2 0/2 -/2 0/4 -/4"], key=40, kit="dry", dr=9, rv=.08)
S("gothic-rock", 112, "0m 8 5m 7", "k x...x...x...x...; s ........X.......; h xxxxxxxxxxxxxxxx; f ......x.......xx; t ....x.......x...",
  ["bs*1.2 [a a d a]2 [c c d c]2", "cl a/2 e/2 d/2 c/2 f/2 e/2 d/2 c/2", "ch*.9 C/16"], key=38, kit="el", dr=3, rv=.8, ec=[3, .4, .35], mod=2)
S("doom-metal", 58, "0p 6p 5p 1p", "k X.......x.x.....; s ........X.......; r x...x...x...x...; c X...............",
  ["gt 0p/10 1p/2 0p/4", "db a/10 1/2 a/4"], key=35, kit="big", dr=10, rv=.5)
S("pop-punk", 182, "0 7 9m 5", "k x.....x.x.x.....; s ....X.......X...; H x.x.x.x.x.x.x.x.; c X...............",
  ["gt=1100 [0px/2]7 0p/2", "gt=0011 C/2 C/2 C/2 C/2 C/2 C/2 C/2 C/2", "bs [a/2]8", "ld*.8=0011 4o/2 4o/2 7o/2 4o/2 2o/4 0o/4"], key=40, kit="dry", dr=7, rv=.15)
S("skate-punk", 208, "9m 5 0 7", "k x...x.x.x...x.x.; s ..X...X...X...X.; r x.x.x.x.x.x.x.x.; c X...............",
  ["gt [0p]16", "ld*.9 e/2 e/2 f/2 e/2 d/2 c/2 d/4", "bs a a b b c c b b a a c c d d c c"], key=40, kit="dry", dr=7, rv=.12)
S("noise-rock", 108, "0p 0p 0p 0p", "k x..x..x.....x.x.; s ....X.....X.....; f x.x...x.x...x.x.; c ........X.......",
  ["db 0/3 0/3 6/2 5/3 1/5", "gt*.8 0y/6 -/2 6y/3 -/5", "fb~ 18/16 19/16", "ns*.3=0001 0</16"], key=35, kit="dry", dr=10, rv=.25)
S("jangle-pop", 138, "0 7 5 5 2m 5 0 7", "k x.....x.x.......; s ....x.......x...; h x.x.x.x.x.x.x.x.",
  ["tw a/2 d/2 e/2 f/2 e/2 d/2 e/2 c/2", "cl*.6 C/6 C/2 C/8", "bs a/4 b/4 c/4 b/4"], key=43, kit="soft", dr=1, rv=.3, mod=1)
S("thrash-metal", 204, "0p 0p 0p 0p", "k x...x...x...x...|xxxxxxxxxxxxxxxx; s ..X...X...X...X.|....X.......X...; r x.x.x.x.x.x.x.x.",
  ["gt [0x]6 1p/2 [0x]4 3p/2 1p/2 [0x 0x 0x 5p]2 0x 0x 6p/2 5p/2 1p/2", "bs [a]32"], key=40, kit="metal", dr=9, rv=.1)
S("glam-metal", 128, "0 10 5 0", "k x...x..xx...x...; s ....X.......X...; h x.x.x.x.x.x.x.x.; w x...x...x...x...",
  ["gt C/2 -/2 0x C/3 0x 0x C/2 0s/2 C/2", "ld=0101 0 4 7 12 7 4 0 4 7 12 16 12 7 4 7 4", "bs [a/2]8", "vo*1.3=0001 C/4 -/2 C/6 -/4"], key=39, kit="big", dr=7, rv=.75)
S("alternative-rock", 124, "0 3 5 8", "k x.....x.x.....x.; s ....X.......X...; h x.x.x.x.x.x.x.x.|x.x.x.x.x.x.x.x.; ",
  ["bs a/2 a/2 a/2 a/2 a/2 a/2 c/2 a/2", "cl=11110000 a/2 d/2 c/2 e/2 -/8", "gt=00001111 0p/2 0p 0p 0p/2 0p/2 0p/2 0p 0p 0p/4"], key=38, dr=7, rv=.25)
S("indie-rock", 132, "0j 5j 9m 5", "k x..x..x.x..x..x.; s ....X.......X...; h x.x.x.x.x.x.x.x.; q ..x...x...x...x.",
  ["cl C - C C - C C - C - C C - C C -", "cl f/3 e/3 d/2 e/4 -/4", "bs a/3 a/3 a/2 c/3 c/3 b/2"], key=41, kit="lofi", dr=4, rv=.12)
S("brazilian-rock", 134, "9m 5 0 7", "k x..x....x..x....; s ....X.......X...; h x.xxx.xxx.xxx.xx; y ..x...x...x...x.",
  ["cl -/2 C Ck -/2 C Ck -/2 C Ck -/2 C C", "bs a/3 a a/2 c/2 a/3 a a/2 c/2", "gt*.6=0011 0p/8 0p/8", "sq*.5=0011 e/2 f/2 e/2 d/2 e/8"], key=40, kit="big", dr=4, rv=.3, mod=1)
S("black-metal", 188, "0m 8m 3m 1m", "k xxxxxxxxxxxxxxxx; s .x.x.x.x.x.x.x.x; r x.x.x.x.x.x.x.x.",
  ["gt 12t/8 15t/4 14t/4", "gt*.8 7t/16", "bs [a]16", "ch*.5 C/16"], key=40, kit="lofi", dr=10, rv=.85, hp=320)
S("death-metal", 216, "0p 0p 0p 0p", "k xxxxxxxxxxxxxxxx; s .X.X.X.X.X.X.X.X|....X.......X...; r x...x...x...x...",
  ["gt 0t/3 1t 0t/2 6t/2 5t/2 1t/2 3t/2 2t/2 0x 0x 0x 0x 1p/2 0x 0x 4p/2 3p/2 1p/2 0p/2", "db [a]32"], key=35, kit="metal", dr=10, rv=.08)
S("power-metal", 176, "9m 5 0 7", "k xxxxxxxxxxxxxxxx; s ....X.......X...; r x.x.x.x.x.x.x.x.; c X...............",
  ["gt 0p/4 0x 0x 0x 0x 0p/4 0x 0x 0x 0x", "ch*1.3 C/16", "hp*.8 a c d e f e d c a c d e f e d c", "ld=0011 0/4 2/2 4/2 7/6 4/2", "bs [a]16"], key=40, kit="metal", dr=8, rv=.5)
S("sludge-metal", 68, "0p 0p 0p 0p", "k [X.....x.X.......|]3x.x.x.x.x.x.x.x.; s [........X.......|]3.x.x.x.x.x.x.x.x; c X.......X.......",
  ["gt 0p/6 1p/2 0p/4 -2p/4 0p/6 1p/2 0p/8 0p/6 3p/2 1p/8 [0p 0p 1p 1p]4", "db a/6 1/2 a/8", "fb*.7=1000~ 12/16"], key=33, kit="big", dr=10, rv=.3)
S("crust-punk", 184, "0p 0p 3p 1p", "k x..x.x..x..x.x..; s ..X...X...X...X.; c X.......X.......; h x.x.x.x.x.x.x.x.",
  ["gt [0p]12 1p 1p 0p 0p", "db [a]16", "vo*1.2=0001 -12/4 -/4 -12/6 -/2"], key=36, kit="lofi", dr=10, rv=.2)
S("grindcore", 248, "0p 6p 1p 7p", "k xxxxxxxxxxxxxxxx; s xxxxxxxxxxxxxxxx; r x.x.x.x.x.x.x.x.; c X.......X.......",
  ["gt 0t/2 1t/2 6t/2 5t/2 3t/2 4t/2 1t/2 0t/2", "db [a]16"], key=33, kit="metal", dr=10, rv=.06)
S("folk-punk", 164, "0 5 0 7 0 5 7 0", "k x...x...x...x...; s ..x...x...x...x.; q ..x...x...x...x.",
  ["bs a/4 c/4 a/4 c/4", "bj a c e d f e d c a c e d f e d c", "ax C/2 -/2 C/2 -/2 C/2 -/2 C/2 -/2", "wt=0011 e/2 f/2 e d c/2 d/2 e/2 d/4", "vo*1.1=0001 C/4 -/4 C/4 -/4"], key=43, dr=4, rv=.18)
S("visual-kei", 164, "5j 7d 4n 9m", "k x.xxx.xxx.xxx.xx; s ....X.......X...; r x.x.x.x.x.x.x.x.; c X...............",
  ["gt [0x 0x 0p/2]4", "pd*1.3 C/16", "ld e/4 f/2 e/2 d/4 c/4", "pn*.7 a c d e f e d c a c d e f e d c", "bs [a/2 a a]4"], key=40, kit="metal", dr=7, rv=.5)

# ---------- anos 80 tardios e 90 ----------
S("post-hardcore", 138, "0m 0m 8 5m", "k x..x..x...x..x..; s ....X.....X.....|....X.......X...; h x.x.x.x.x.x.x.x.; c X...............",
  ["gt=0111 0p -/2 7y - 0p - 6y/2 - 0p -/2 10o/3", "cl=1000 a/3 c/3 e/2 f/3 d/5", "bs*1.1 a/3 a/3 a/2 c/3 1/3 a/2"], key=38, kit="dry", dr=7, rv=.2)
S("emocore", 148, "5j 0 7 9m", "k x.....x...x.....; s ....x.......x...|........X.......; r x.x.x.x.x.x.x.x.",
  ["cl a/2 d e c f e/2 d/2 e c d/2 f e", "gt*.8=0011 0o/2 0o/2 4o/2 4o/2 2o/4 0o/4", "bs a/6 a/2 c/8"], key=41, dr=5, rv=.35, mod=1)
S("ska-punk", 172, "0 5 0 7", "k x...x...x...x...; s ....X.......X...; h ..x...x...x...x.; r ................|x.x.x.x.x.x.x.x.",
  ["cl=1110 -/2 Ck/2 -/2 C/2 -/2 Ck/2 -/2 C/2", "bs a/2 b/2 c/2 9/2 d/2 9/2 c/2 b/2", "br=0101 e/2 e/2 -/2 f/2 e/2 d/2 c/4", "gt=0001 [0p/2]8"], key=43, kit="dry", dr=6, rv=.15)
S("progressive-metal", 132, "0m 0m 1 8", "k x.xx..x.x.xx..; s ......X.....X.; r x...x...x.x...; c X.............",
  ["gt 0x 0x 7p/2 0x 0x 6p/2 0x 0x 0x 3p/3", "sy=0101~ 24 27 31 24 26 29 31 32 31 29 27 26 24 23", "bs a a 7/2 a a 6/2 a a a 3/3", "pd*.7=0011 C/14"], b=14, key=38, kit="metal", dr=8, rv=.25)
S("shoegaze", 94, "0j 5j 9m 5j", "k x..x..x...x.....; s ....X.......X...; h xoxoxoxoxoxoxoxo",
  ["gt C/2 C/2 C/2 C/2 C/2 C/2 C/2 C/2", "gt*.8 7ot/16", "ch*.7 f</8 e/8", "bs [a/2]8"], key=41, kit="lofi", dr=8, rv=1, mod=3)
S("madchester", 112, "0d 0d 5d 0d", "k x..x..x...x.x...; s ....X..o.o..X..o; h xxxxxxxxxxxxxxxx; g ..x..x....x..x.x; q ....x.......x...; v x.x.x.x.x.x.x.x.",
  ["wa C - Ck C -/2 Ck C C - Ck C - Ck C Ck", "pn=0011 C/3 C/3 C/4 C/3 C/3", "bs a/2 - a 3 - 5/2 -/2 7 5 3/2 a/2", "og*.5 C/16"], key=45, dr=3, rv=.3, sw=.22, mod=1)
S("alternative-metal", 114, "0p 0p 0p 3p", "k x..x..x.x.....x..x..x...; s ....X.......X.......X...; h x...x...x...x...x...x...",
  ["gt 0x - 0x 0p/3 1p/2 0x 0x -/2 0x - 3p/4 0x 0x 1p/2 -/2", "ch*.9 f/12 e/12", "db a/2 a a/3 1/2 a a -/2 a/2 3/4 a a 1/2 -/2"], b=24, key=36, dr=8, rv=.3)
S("rap-rock", 98, "0p 0p 0p 0p", "k x.....xx..x.....; s ....X.......X...; h x.x.x.x.x.x.x.x.; z ............x.xx|..............x.",
  ["gt 0p/2 -/2 0/2 3 0 5p/2 -/2 3p/2 0p/2 -/16", "sb a/6 a a -/2 a/6", "db*.6 a/2 -/2 a/2 3 a 5/2 -/2 3/2 a/2 -/16", "vo*.9=0101 -/12 0/2 0/2"], key=38, kit="el", dr=8, rv=.1, sw=.12)
S("grunge", 112, "0p 3p 10p 5p", "k x.....x.x.x.....; s ....X.......X...; h x.x.x.x.x.x.x.x.; ",
  ["cl=11110000 a/2 -/2 c/2 d/2 -/4 c/4", "gt=00001111 0p/3 0p 0pk 0pk 0p/2 0p/2 0pk 0pk 0p/2 1p/2", "bs a/3 a a/4 a/2 a/2 a/4", "fb*.35=00010000~ 12</16"], key=38, dr=9, rv=.25, mod=1)
S("math-rock", 146, "0j 0j 5j 9n", "k x..x.....x..x.....x...; s ......x.......x.....x.; r x.x.x.x.x.x.x.x.x.x.x.; t ................xx....",
  ["cl 12 16 19 23 19 16 14 19 21 26 21 12 16 19 23 24 23 19 16 14 11 7", "cl*.8 a/3 e/3 f/2 d/3 c/3 e/4 f/4", "bs a/3 c/3 d/2 a/3 c/3 b/4 c/4"], b=22, key=41, kit="dry", dr=2, rv=.12)
S("industrial-metal", 128, "0p 0p 3p 1p", "k X...X...X...X...; s ....X.......X...; h ..x...x...x...x.; a ..............x.",
  ["gt 0x 0x - 0x 0x - 0x 0x - 0x 0x - 0p/2 -/2", "sb*.8 [12 0 0 12 0 0 12 0]2", "sq*.4~ 24 25 24 31 24 25 24 30", "ns*.3=0001 0</16"], key=36, kit="ind", dr=10, rv=.2)
S("metalcore", 166, "0p 0p 0p 0p", "k x...x...x...x...|xxxxxxxxxxxxxxxx|x..x..x....x.x..|x..x..x....x.x..; s ..X...X...X...X.|....X.......X...|........X.......|........X.......; r x.x.x.x.x.x.x.x.|x.x.x.x.x.x.x.x.|................|................; c X...............|X...............|X...X...X...X...|X...X...X...X...",
  ["gt=1100 0x 0x 3p 0x 0x 5p 0x 0x 7p 0x 0x 5p 3p/2 2p/2", "gt=0011 0px/2 - 0px/2 - 0px/2 -/3 0px/2 0px/3", "ld*.9=0100~ 7/2 8/2 10/2 8/2 7/2 3/2 5/4", "ld*.9=0100~ 10/2 12/2 15/2 12/2 10/2 7/2 8/4", "db a/2 - a/2 - a/2 -/3 a/2 a/3"], key=36, kit="metal", dr=9, rv=.15)
S("stoner-rock", 90, "0p 0p 0p 0p", "k x..x..x.x..x....; s ....X.......X...; H x...x...x...x...; w x.x.x.x.x.x.x.x.",
  ["gt 0p/3 0 3/2 5/2 0p/3 0 6l/2 5/2 0p/3 0 3/2 0/2 10/2 7/2 3/2 5/2", "db a/3 a 3/2 5/2 a/3 a 6/2 5/2 a/3 a 3/2 a/2 -2/2 a/2 3/2 5/2"], key=36, dr=10, rv=.2, sw=.25)
S("gothic-metal", 92, "0m 8 3 7", "k x.....x.x.xx....; s ........X.......; r x...x...x...x...; c X...............",
  ["gt 0p/8 0p/4 0p/4", "og*1.2 C/16", "ch*1.3 f</4 e/4 f/8", "bs a/8 a/8", "vo*.6=0001 -12/8 -10/8"], key=36, dr=8, rv=.75)
S("folk-metal", 156, "0m 10 8 10", "k xxxxxxxxxxxx; s ...X.....X..; r x..x..x..x..",
  ["vl d e d c d c b c b a/2 -", "wt*.8=0011 f e d f e d e d c d/3", "gt 0p/2 0x 0x 0x 0x 0p/2 0x 0x 0x 0x", "ax*.8 C/3 C/3 C/3 C/3", "bs a/3 c/3 a/3 c/3"], g=3, key=38, kit="metal", dr=8, rv=.3)
S("groove-metal", 112, "0p 0p 0p 0p", "k x.xx..x.x.xx..x.; s ....X.......X...; r x...x...x...x...",
  ["gt 0px - 0x 0x -/2 0p/2 0px - 0x 0x - 1p/2 - 0px - 0x 0x -/2 3p/2 0x 0x 6l/2 5/2 3/2", "db a - a a -/2 a/2 a - a a - 1/2 -", "ld*.6=0001~ -/12 24l/4"], key=38, kit="metal", dr=10, rv=.08)
S("riot-grrrl", 164, "0p 3p", "k x...x...x...x...; f x.x.x.x.x.x.x.x.; s ....X..x....X...",
  ["bs*1.3 a/2 a/2 a/2 3/2 a/2 a/2 -2/2 a/2", "gt=0011 0p/2 0p/2 0p/2 0p/2 0p/2 0p 0p 0p/2 0p/2", "vo*1.3=0101 12/2 -/2 12/2 -/2 12/6 -/2", "fb*.4=1000~ 7</16"], key=43, kit="lofi", dr=8, rv=.12)
S("post-rock", 84, "0 0 9m 5 0 0 9m 5", "k ................|................|................|................|x.......x.x.....|x.......x.x.....|x..x..x.x..x..x.|x..x..x.x..x..x.; s ................|................|................|................|....x.......x...|....x.......x...|....X.......X...|XXXXXXXXXXXXXXXX; r ................|................|x...x...x...x...|x...x...x...x...|x.x.x.x.x.x.x.x.",
  ["cl a/3 e/3 f/2 e/3 d/3 c/2", "cl=00111111 24t/8 23t/8", "pd=00001111 C</16", "bs=00111111 a/8 a/8", "gt=00000011 C/2 C/2 C/2 C/2 C/2 C/2 C/2 C/2"], key=41, dr=7, rv=.95, ec=[3, .55, .55])
S("britpop", 134, "0 4 9m 5 0 7 5 5", "k x.....x.x.......; s ....X.......X...; H x.x.x.x.x.x.x.x.; q x.xxx.xxx.xxx.xx",
  ["ac C/2 C C - C C C C/2 C C - C C C", "gt*.7 C/8 -/4 0s/2 C/2", "pd=0011 C/16", "bs a/4 c/2 a/4 b/2 c/4", "vo*.8=0011 f/4 e/4 d/8"], key=43, dr=4, rv=.3)
S("nu-metal", 100, "0p 0p 0p 0p", "k x..x..x...x..x..; s ....X.......X...; h x.x.x.x.x.x.x.x.; z ................|..........x.x.xx; u X...............|................|................|................",
  ["gt 0p/2 - 0x -/2 0p/2 - 0x 1p/2 -/2 0p/2 0p/2 - 0x -/2 0p/2 - 3p/3 1p/4", "cl*.8 12/2 18/2 13/4 12/2 18/2 13/4", "sl a/2 - 12 -/2 a/2 - 12 1/2 -/4"], key=33, kit="metal", dr=9, rv=.15, sw=.1)
S("post-grunge", 116, "9m 5 0 7", "k x.......x.x.....; s ....X.......X...; r x.x.x.x.x.x.x.x.; c X...............",
  ["gt 0p/6 0p/2 0p/4 0p/4", "ac*.8 a/2 c/2 d/2 e/2 d/2 c/2 e/2 d/2", "bs a/6 a/2 a/8", "vo*.7=0011 e/6 d/2 c/8"], key=38, kit="big", dr=6, rv=.35)
S("symphonic-metal", 142, "0m 8 10 7 0m 5m 7 7", "k xxxxxxxxxxxxxxxx; s ....X.......X...; c X.......X.......; f x...............",
  ["vl [d d e d]2 [f f e d]2", "br a/8 c/4 d/4", "ch*1.5 C/8 C/8", "gt 0p/4 0x 0x 0x 0x 0p/4 0x 0x 0x 0x", "bs [a]16", "ce [a/2]8"], key=38, kit="metal", dr=8, rv=.7)
S("neue-deutsche-harte", 122, "0p 0p 3p 1p", "k X...X...X...X...; s ....X.......X...; h xoxoxoxoxoxoxoxo; c X...............",
  ["gt 0p/3 - 0px/2 0px/2 0p/3 - 0px/2 0px/2", "sq*.7~ [12 12 24 12 15 12 24 12]2", "ch*.8=0011 0/16", "db a/4 a/4 a/4 a/4"], key=38, kit="ind", dr=9, rv=.25)
S("screamo", 164, "0m 8 3 10", "k x.......x.......|x.......x.......|xxxxxxxxxxxxxxxx|x..x..x..x..x.x.; s ................|........o.......|.x.x.x.x.x.x.x.x|....X.....X...X.; c ................|................|X.......X.......|X.....X.....X...",
  ["cl=1100 a d e c f e d e c d f e d c b c", "gt=0011 12t/4 15t/4 14t/4 10t/4", "gt*.8=0011 0p/2 0p 0p 0p/2 0p/2 0p 0p 0p/2 0p/2 0p/2", "bs a/8 c/8"], key=38, kit="lofi", dr=8, rv=.45)
S("melodic-death-metal", 176, "0m 8 10 3", "k xxxxxxxxxxxxxxxx; s ..X...X...X...X.|....X.......X...; r x.x.x.x.x.x.x.x.",
  ["gt 12t/2 14t/2 15t/4 19t/2 17t/2 15t/2 14t/2", "gt 15t/2 17t/2 19t/4 22t/2 20t/2 19t/2 17t/2", "gt*.7 [0x]14 0p/2", "db [a]16"], key=36, kit="metal", dr=10, rv=.2)
S("slowcore", 60, "0j 0j 5j 5m", "k x...............; i ........x.......; r x.......x.......",
  ["cl a/4 c/4 e/8", "cl*.6=0101 -/6 f/10", "bs a/16"], key=41, kit="soft", dr=1, rv=.6)
S("post-metal", 80, "0m 0m 8 3 0m 0m 8 1", "k x.....x.........; f x..x..x...x..x..|x..x..x...x.xxxx; m ....x.......x...; s ................|................|................|................|........X.......; c ................|................|................|................|X...............",
  ["cl=11110000 a/3 c/3 e/4 d/3 c/3", "gt=00001111 0p/3 0p/3 0p/2 0p/3 0p/3 1p/2", "pd C</16", "db a/12 1/4", "gt*.7=00001111 12t/8 15t/8"], key=36, kit="big", dr=9, rv=.8, ec=[3, .4, .35])

# ---------- 2000 em diante ----------
S("post-punk-revival", 146, "0m 3 10 5m", "k x...x...x...x...; s ....X.......X...; H ..x...x...x...x.; h x...x...x...x...",
  ["cl*1.1 [f]4 [e]4 [d]4 [e]4", "gt*.7 0o/2 0o/2 7o/2 0o/2 -/2 5o/2 3o/2 -/2", "bs [a/2]8"], key=40, kit="dry", dr=4, rv=.2)
S("deathcore", 152, "0p 0p 0p 0p", "k xxxxxxxxxxxxxxxx|x..x.x....x...xx; s .X.X.X.X.X.X.X.X|........X.......; c X...X...X...X...; u ................|X...............",
  ["gt 0t/4 1t/2 6t/2 5t/4 1t/4 0px/3 0px/2 0px/3 -/2 1y/2 -/2 0px 0px", "db a/4 1/2 6/2 5/4 1/4 a/3 a/2 a/3 -/2 1/2 -/2 a a"], key=30, kit="metal", dr=10, rv=.15)
S("djent", 128, "0p 0p 0p 0p", "k x..x.x..x.xx.x.; s ........X.......; c x...x...x...x...",
  ["gt 0x/2 - 0x - 0x/2 - 0x - 0x 13x -  0x 12", "db a/2 - a - a/2 - a - a a - a a", "pd*1.2=0011~ 24</16 23/16", "cl*.5~ -/6 31/2 26/4 34/4"], key=30, kit="metal", dr=10, rv=.25, ec=[3, .4, .25])

# ---------- incluídos em dezembro de 2026 ----------
# 9/8 em 2+2+2+3, com o saz elétrico (cordas em pares) à frente.
S("anatolian-rock", 132, "0m 0m 10 0m", "k x...x...x...x.....; s ....X...X.......X.; q x.x.x.x.x.x.x.x.x.; j x.......x...x..x..; g ..x.x.....x...x..x",
  ["tw*1.1~ 12/2 14/2 15/2 14/2 12/2 10/2 12/2 10 8 7/2", "gt*.6=0011 0p/4 0p/4 7p/4 0p/6", "og*.6 C/18", "bs a/4 a/2 c/2 a/4 c/2 b/2 a/2"], b=18, key=40, dr=7, rv=.35, mod=1)
S("no-wave", 138, "0 0 0 0", "k x..x..x.x..x..x.; s ....X..X....X...; f x.......x.....x.; w ..x..x....x..x..",
  ["bs*1.2~ 0 0 - 12 0 - 10 - 0 0 - 1 - 0 3/2", "gt*.8=1010~ 1y - -/2 6y/2 -/2 7yl/4 -/4", "sx=0101~ 13 12 18/2 -/2 17 13 19l/4 -/4", "fa*.6=0011~ 0y -/2 0y -/2 1y -/2 0y -/2 6y 0y/3"], key=43, kit="lofi", dr=7, rv=.15)
S("funk-metal", 106, "0p 0p 0p 3p", "k X..x..x..x.x....; s ....X..o.o..X..o; h x.xxx.xxx.xxx.x.; H ..............x.",
  ["sl*1.2 0/2 0 12 - 10 12 - 0 0 12 - 3/2 5 6", "gt 0p/2 0x - 0x 0p -/2 3p 0x - 0x 5p/2 6p/2", "wa*.7=0101 Ck Ck - C Ck - C - Ck Ck - C - C Ck -", "vo*.8=0001 C/2 -/2 C/2 -/2 C/4 -/4"], key=40, kit="dry", dr=8, rv=.12)
S("neoclassical-metal", 160, "0m 5m 7 0m 8 5m 7d 7d", "k xx..xx..xx..xx..; s ....X.......X...; r x...x...x...x...; c X...............",
  ["ld=11110011 f e d c e d c b d c b a c b a b", "ld=00001100~ 12 15 18 21 24 21 18 15 14 17 20 23 26 23 20 17", "hp*.9 a c d e c d e f d e f e d c b c", "gt*.8 [0p/2 0x 0x]4", "bs a/2 c/2 d/2 c/2 a/2 c/2 b/2 c/2"], key=40, kit="metal", dr=8, rv=.4)
S("crossover-thrash", 190, "0p 0p 0p 0p", "k x...x.x.x...x.x.|x...x.x.x...x.x.|x.....x.x.xx....|x.....x.x.xx....; s ..X...X...X...X.|..X...X...X...X.|........X.......|........X...X.X.; h x.x.x.x.x.x.x.x.|x.x.x.x.x.x.x.x.|................|................; c X...............|................|X...X...X...X...|X...X...X...X...",
  ["gt=1100 0x 0x 0x 0x 3p/2 0x 0x 5p/2 0x 0x 1p/2 0p/2", "gt=0011 0p/2 0x 0x -/2 0p/2 1p/2 0x 0x 3p/2 1p/2", "bs=1100 a a a a 3/2 a a 5/2 a a 1/2 a/2", "bs=0011 a/2 a a -/2 a/2 1/2 a a 3/2 1/2", "vo*1.2=0011 12/2 -/2 12/2 -/10"], key=40, kit="dry", dr=9, rv=.1)
# Baque de maracatu: alfaias no surdo, gonguê no cowbell, caixa e ganzá.
S("manguebeat", 96, "0p 0p 0p 10p", "k x.....x...x.....; f X..x..X...x.x...; w x.x..x.x.x..x.x.; s oXooXoooXooXooXo; v xoxxxoxxxoxxxoxx; z ................|..............xx",
  ["gt=0111 0p/3 0x - 0p/2 3p 0x - -/2 5p/2 3p 0p", "sl a/3 a -/2 12 10 a/2 3/2 5 3 a/2", "wa*.7=0101 Ck - Ck C - Ck C - Ck Ck - C - Ck C -", "vo*.7=0011 0 0 - 0 0/2 -/2 0 0 3/2 0/2 -/2"], key=40, kit="big", dr=8, rv=.2, sw=.08)

# Ajuste de volume, medido no navegador com ROCK.renderTest, para todos soarem parecido.
VOL = {
    "folk": 1.8, "country": 1.08, "blues": 0.73, "rnb": 0.78, "gospel": 1.05, "classical-music": 1.34,
    "rockabilly": 0.7, "rock-n-roll": 0.63, "garage-rock": 0.85, "surf": 0.79, "beat": 0.87, "baroque-pop": 1.22,
    "pop-rock": 0.94, "folk-rock": 1.04, "psychedelic-rock": 0.83, "blues-rock": 0.79, "proto-punk": 0.83, "art-rock": 1.06,
    "classic-rock": 0.87, "jazz-rock": 0.99, "tropicalia": 1.09, "krautrock": 0.82, "progressive-rock": 1.13, "space-rock": 0.7,
    "country-rock": 1.2, "funk-rock": 0.95, "hard-rock": 0.97, "latin-rock": 1.11, "heavy-metal": 0.88, "glam-rock": 0.76,
    "southern-rock": 0.77, "soft-rock": 1.12, "pub-rock": 0.82, "power-pop": 0.72, "punk-rock": 0.89, "heartland-rock": 0.82,
    "arena-rock": 0.71, "post-punk": 0.94, "nwobhm": 0.71, "new-wave": 0.87, "dance-punk": 1.07, "industrial": 1.02,
    "synth-pop": 1.02, "street-punk": 0.81, "neo-psychedelia": 0.78, "speed-metal": 0.79, "hardcore": 0.87, "psychobilly": 0.67,
    "doom-metal": 0.92, "pop-punk": 0.84, "gothic-rock": 0.76, "skate-punk": 0.75, "thrash-metal": 0.87, "jangle-pop": 1.02,
    "noise-rock": 0.87, "glam-metal": 0.79, "indie-rock": 0.9, "alternative-rock": 1.06, "brazilian-rock": 0.93, "death-metal": 0.78,
    "sludge-metal": 0.89, "black-metal": 0.8, "power-metal": 0.75, "crust-punk": 0.84, "grindcore": 0.8, "folk-punk": 1.09,
    "post-hardcore": 0.93, "emocore": 0.75, "ska-punk": 1, "visual-kei": 0.72, "progressive-metal": 0.88, "rap-rock": 0.96,
    "madchester": 0.95, "alternative-metal": 0.85, "shoegaze": 0.73, "grunge": 0.98, "math-rock": 0.85, "industrial-metal": 0.97,
    "metalcore": 0.84, "stoner-rock": 0.86, "gothic-metal": 0.79, "riot-grrrl": 0.78, "groove-metal": 1.02, "folk-metal": 0.79,
    "post-rock": 1.04, "nu-metal": 0.87, "post-grunge": 0.8, "britpop": 0.87, "screamo": 0.84, "neue-deutsche-harte": 0.81,
    "melodic-death-metal": 0.72, "slowcore": 1.32, "symphonic-metal": 0.64, "post-punk-revival": 0.79, "deathcore": 0.83, "post-metal": 0.82,
    "djent": 0.81,
    # Provisório: falta medir no navegador.
    "crossover-thrash": 0.92, "funk-metal": 0.81, "no-wave": 0.97, "neoclassical-metal": 0.76, "anatolian-rock": 0.61, "manguebeat": 0.85,
}
