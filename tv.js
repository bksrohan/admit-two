// Each row is a selected acting cast for one episode. Never merge guest
// casts when checking whether two actors can connect through a show.
const series=new Map()
for(const row of `The Office|Murder|Creed Bratton|Steve Carell|John Krasinski|Jenna Fischer|Rainn Wilson|Ed Helms|Mindy Kaling|B.J. Novak|Leslie David Baker|Brian Baumgartner|Kate Flannery|Angela Kinsey|Oscar Nuñez|Phyllis Smith|Ellie Kemper
The Office|Goodbye, Michael|Steve Carell|John Krasinski|Jenna Fischer|Rainn Wilson|Will Ferrell|Ed Helms|Mindy Kaling|Brian Baumgartner|Creed Bratton|Angela Kinsey|Oscar Nuñez|Phyllis Smith|Ellie Kemper|Kate Flannery
The Office|Search Committee|John Krasinski|Rainn Wilson|Jenna Fischer|Ed Helms|Creed Bratton|Jim Carrey|James Spader|Will Arnett|Kathy Bates|Ricky Gervais|Ray Romano|Catherine Tate|Mindy Kaling|B.J. Novak|Paul Lieberstein
The Office|Stress Relief|Steve Carell|Rainn Wilson|John Krasinski|Jenna Fischer|Creed Bratton|Jack Black|Jessica Alba|Cloris Leachman|Leslie David Baker|Angela Kinsey|Ed Helms|Mindy Kaling|Oscar Nuñez|Brian Baumgartner|Kate Flannery|Phyllis Smith|Paul Lieberstein|B.J. Novak
The Office|The Convict|Steve Carell|Rainn Wilson|John Krasinski|Jenna Fischer|Creed Bratton|Ed Helms|Rashida Jones|Wayne Wilderson|Brian Baumgartner|Mindy Kaling|Leslie David Baker
Friends|The One with the Screamer|Jennifer Aniston|Courteney Cox|Lisa Kudrow|Matt LeBlanc|Matthew Perry|David Schwimmer|Ben Stiller
Friends|The One with the Rumor|Jennifer Aniston|Courteney Cox|Lisa Kudrow|Matt LeBlanc|Matthew Perry|David Schwimmer|Brad Pitt
Friends|The One with the Pediatrician|Jennifer Aniston|Courteney Cox|Lisa Kudrow|Matt LeBlanc|Matthew Perry|David Schwimmer|Paul Rudd
Friends|The One Where Ross Meets Elizabeth's Dad|Jennifer Aniston|Courteney Cox|Lisa Kudrow|Matt LeBlanc|Matthew Perry|David Schwimmer|Bruce Willis
Friends|The One After the Superbowl, Part 2|Jennifer Aniston|Courteney Cox|Lisa Kudrow|Matt LeBlanc|Matthew Perry|David Schwimmer|Julia Roberts|Jean-Claude Van Damme
The Simpsons|Lisa the Vegetarian|Yeardley Smith|Dan Castellaneta|Julie Kavner|Nancy Cartwright|Hank Azaria|Harry Shearer|Paul McCartney|Linda McCartney
The Simpsons|Homer's Barbershop Quartet|Dan Castellaneta|Julie Kavner|Nancy Cartwright|Yeardley Smith|Hank Azaria|Harry Shearer|George Harrison|David Crosby
The Simpsons|Brush with Greatness|Dan Castellaneta|Julie Kavner|Nancy Cartwright|Yeardley Smith|Hank Azaria|Harry Shearer|Ringo Starr|Jon Lovitz
The Simpsons|When You Dish Upon a Star|Dan Castellaneta|Julie Kavner|Nancy Cartwright|Yeardley Smith|Hank Azaria|Harry Shearer|Alec Baldwin|Kim Basinger|Ron Howard
Will & Grace|Bacon and Eggs|Eric McCormack|Debra Messing|Megan Mullally|Sean Hayes|Kevin Bacon
Parks and Recreation|Flu Season|Amy Poehler|Rashida Jones|Nick Offerman|Chris Pratt|Aziz Ansari|Aubrey Plaza|Rob Lowe|Adam Scott|Jim O'Heir|Retta
Parks and Recreation|The Debate|Amy Poehler|Paul Rudd|Rashida Jones|Nick Offerman|Chris Pratt|Aziz Ansari|Aubrey Plaza|Rob Lowe|Adam Scott|Jim O'Heir|Retta
Seinfeld|The Yada Yada|Jerry Seinfeld|Jason Alexander|Julia Louis-Dreyfus|Michael Richards|Bryan Cranston|Debra Messing
30 Rock|I Do Do|Matt Damon|Tina Fey|Alec Baldwin|Elizabeth Banks|Julianne Moore|Tracy Morgan|Jane Krakowski|Jack McBrayer|Will Forte
30 Rock|The One with the Cast of Night Court|Tina Fey|Alec Baldwin|Jennifer Aniston|Tracy Morgan|Jane Krakowski|Jack McBrayer
Modern Family|Great Expectations|Ed O'Neill|Sofía Vergara|Julie Bowen|Ty Burrell|Eric Stonestreet|Jesse Tyler Ferguson|Edward Norton|Elizabeth Banks
Community|Spanish 101|Joel McHale|Gillian Jacobs|Danny Pudi|Yvette Nicole Brown|Alison Brie|Donald Glover|Chevy Chase|Ken Jeong
Brooklyn Nine-Nine|The Box|Andy Samberg|Andre Braugher|Sterling K. Brown
How I Met Your Mother|The Playbook|Josh Radnor|Jason Segel|Cobie Smulders|Neil Patrick Harris|Alyson Hannigan
Arrested Development|Pilot|Jason Bateman|Michael Cera|Will Arnett|Jessica Walter|Portia de Rossi|Tony Hale|David Cross|Alia Shawkat|Jeffrey Tambor|Ron Howard
It's Always Sunny in Philadelphia|The Gang Gets Held Hostage|Charlie Day|Danny DeVito|Glenn Howerton|Rob McElhenney|Kaitlin Olson|Jimmi Simpson|Nate Mooney
The Big Bang Theory|The Bow Tie Asymmetry|Jim Parsons|Johnny Galecki|Kaley Cuoco|Simon Helberg|Kunal Nayyar|Mayim Bialik|Melissa Rauch|Mark Hamill|Kathy Bates|Laurie Metcalf
New Girl|Prince|Zooey Deschanel|Jake Johnson|Max Greenfield|Lamorne Morris|Hannah Simone|Damon Wayans Jr.|Prince
Breaking Bad|Better Call Saul|Bryan Cranston|Aaron Paul|Bob Odenkirk|Dean Norris|Anna Gunn|RJ Mitte|Matt Jones|Steven Michael Quezada
Breaking Bad|Face Off|Bryan Cranston|Aaron Paul|Bob Odenkirk|Giancarlo Esposito|Mark Margolis|Anna Gunn|Dean Norris
Better Call Saul|Breaking Bad|Bob Odenkirk|Bryan Cranston|Aaron Paul|Jonathan Banks|Carol Burnett|Pat Healy
Better Call Saul|Uno|Bob Odenkirk|Jonathan Banks|Rhea Seehorn|Michael McKean|Patrick Fabian|Raymond Cruz
Stranger Things|The Vanishing of Will Byers|Winona Ryder|David Harbour|Millie Bobby Brown|Finn Wolfhard|Noah Schnapp|Gaten Matarazzo|Caleb McLaughlin|Natalia Dyer|Charlie Heaton|Joe Keery|Matthew Modine
Game of Thrones|The Lion and the Rose|Peter Dinklage|Lena Headey|Nikolaj Coster-Waldau|Pedro Pascal|Sophie Turner|Jack Gleeson|Natalie Dormer|Charles Dance|Diana Rigg|Gwendoline Christie
Game of Thrones|Winter Is Coming|Sean Bean|Peter Dinklage|Lena Headey|Nikolaj Coster-Waldau|Kit Harington|Emilia Clarke|Jason Momoa|Sophie Turner|Maisie Williams|Richard Madden|Isaac Hempstead Wright
The Last of Us|When You're Lost in the Darkness|Pedro Pascal|Bella Ramsey|Gabriel Luna|Nico Parker|Anna Torv|John Hannah
The Last of Us|Long, Long Time|Pedro Pascal|Bella Ramsey|Nick Offerman|Murray Bartlett|Anna Torv
The Bear|Forks|Ebon Moss-Bachrach|Olivia Colman|Will Poulter|Sarah Ramos|Andrew Lopez
The Bear|Fishes|Jeremy Allen White|Ebon Moss-Bachrach|Abby Elliott|Jon Bernthal|Jamie Lee Curtis|Bob Odenkirk|Sarah Paulson|John Mulaney|Gillian Jacobs
The Mandalorian|Chapter 16 – The Rescue|Pedro Pascal|Giancarlo Esposito|Katee Sackhoff|Mark Hamill|Ming-Na Wen|Gina Carano|Temuera Morrison
Euphoria|Pilot|Zendaya|Hunter Schafer|Jacob Elordi|Sydney Sweeney|Alexa Demie|Maude Apatow|Angus Cloud|Barbie Ferreira
Succession|Celebration|Brian Cox|Jeremy Strong|Kieran Culkin|Sarah Snook|Matthew Macfadyen|Nicholas Braun|Alan Ruck
Only Murders in the Building|The Show Must…|Steve Martin|Martin Short|Selena Gomez|Meryl Streep|Paul Rudd|Jesse Williams|Ashley Park
WandaVision|On a Very Special Episode…|Elizabeth Olsen|Paul Bettany|Kathryn Hahn|Evan Peters|Teyonah Parris|Kat Dennings|Randall Park
Loki|Ouroboros|Tom Hiddleston|Owen Wilson|Ke Huy Quan|Wunmi Mosaku|Sophia Di Martino
Hawkeye|So This Is Christmas?|Jeremy Renner|Hailee Steinfeld|Florence Pugh|Vincent D'Onofrio|Vera Farmiga|Tony Dalton|Alaqua Cox
Moon Knight|The Goldfish Problem|Oscar Isaac|Ethan Hawke
The Falcon and the Winter Soldier|The Star-Spangled Man|Anthony Mackie|Sebastian Stan|Wyatt Russell|Daniel Brühl|Carl Lumbly|Erin Kellyman
True Detective|The Long Bright Dark|Matthew McConaughey|Woody Harrelson|Michelle Monaghan|Michael Potts|Tory Kittles
Big Little Lies|Somebody's Dead|Reese Witherspoon|Nicole Kidman|Shailene Woodley|Zoë Kravitz|Laura Dern|Alexander Skarsgård|Adam Scott
Fargo|The Crocodile's Dilemma|Billy Bob Thornton|Martin Freeman|Allison Tolman|Colin Hanks|Bob Odenkirk
The Boys|The Name of the Game|Karl Urban|Jack Quaid|Antony Starr|Erin Moriarty|Chace Crawford|Elisabeth Shue|Simon Pegg
Wednesday|Wednesday's Child Is Full of Woe|Jenna Ortega|Catherine Zeta-Jones|Luis Guzmán|Gwendoline Christie|Emma Myers|Christina Ricci
The White Lotus|Arrivals|Jennifer Coolidge|Sydney Sweeney|Murray Bartlett|Alexandra Daddario|Connie Britton|Steve Zahn|Natasha Rothwell
Ted Lasso|Pilot|Jason Sudeikis|Hannah Waddingham|Brett Goldstein|Juno Temple|Brendan Hunt|Nick Mohammed|Phil Dunster
The Queen's Gambit|Adjournment|Anya Taylor-Joy|Thomas Brodie-Sangster|Marcin Dorociński
Sherlock|A Study in Pink|Benedict Cumberbatch|Martin Freeman|Una Stubbs|Rupert Graves|Mark Gatiss|Louise Brealey
The Sopranos|Pilot|James Gandolfini|Edie Falco|Michael Imperioli|Lorraine Bracco|Dominic Chianese|Nancy Marchand
Lost|Pilot, Part 1|Matthew Fox|Evangeline Lilly|Josh Holloway|Dominic Monaghan|Jorge Garcia|Naveen Andrews|Daniel Dae Kim|Emilie de Ravin|Terry O'Quinn
House|Pilot|Hugh Laurie|Robert Sean Leonard|Lisa Edelstein|Omar Epps|Jennifer Morrison|Jesse Spencer|Robin Tunney
Rick and Morty|Pickle Rick|Justin Roiland|Spencer Grammer|Sarah Chalke|Danny Trejo|Susan Sarandon
Suits|Pilot|Gabriel Macht|Patrick J. Adams|Meghan Markle|Gina Torres|Sarah Rafferty|Rick Hoffman`.split('\n')){
 const [show,episode,...cast]=row.split('|')
 if(!series.has(show))series.set(show,[])
 series.get(show).push({episode,cast})
}
Object.assign(films,{
 'A Quiet Place':['John Krasinski','Emily Blunt','Millicent Simmonds','Noah Jupe'],
 'The Hangover':['Bradley Cooper','Ed Helms','Zach Galifianakis','Ken Jeong','Justin Bartha','Heather Graham'],
 'The 40-Year-Old Virgin':['Steve Carell','Paul Rudd','Seth Rogen','Catherine Keener','Romany Malco','Mindy Kaling'],
 'Inside Out':['Amy Poehler','Mindy Kaling','Bill Hader','Phyllis Smith','Lewis Black','Diane Lane','Kyle MacLachlan'],
 'The LEGO Movie':['Chris Pratt','Will Arnett','Elizabeth Banks','Morgan Freeman','Will Ferrell','Liam Neeson','Alison Brie','Nick Offerman'],
 'Just Go with It':['Jennifer Aniston','Adam Sandler','Nicole Kidman','Brooklyn Decker'],
 'Bruce Almighty':['Jim Carrey','Jennifer Aniston','Morgan Freeman','Steve Carell'],
 'The Truman Show':['Jim Carrey','Laura Linney','Ed Harris','Paul Giamatti'],
 'The Big Sick':['Kumail Nanjiani','Ray Romano','Holly Hunter','Zoe Kazan'],
 'Palm Springs':['Andy Samberg','Cristin Milioti','J.K. Simmons','Peter Gallagher'],
 'Elf':['Will Ferrell','Zooey Deschanel','James Caan','Bob Newhart','Mary Steenburgen','Peter Dinklage'],
 'Star Wars: The Last Jedi':['Mark Hamill','Carrie Fisher','Daisy Ridley','John Boyega','Adam Driver','Oscar Isaac','Laura Dern','Benicio del Toro'],
 'The Hobbit: An Unexpected Journey':['Martin Freeman','Ian McKellen','Richard Armitage','Elijah Wood','Hugo Weaving','Cate Blanchett','Ian Holm'],
 'Killing Them Softly':['James Gandolfini','Brad Pitt','Ray Liotta','Richard Jenkins','Ben Mendelsohn'],
 'Ant-Man':['Paul Rudd','Evangeline Lilly','Michael Douglas','Corey Stoll','Michael Peña','Anthony Mackie'],
 'Stuart Little':['Hugh Laurie','Geena Davis','Michael J. Fox','Nathan Lane'],
 'Spy Kids':['Danny Trejo','Antonio Banderas','Carla Gugino','Alan Cumming','Alexa PenaVega','Daryl Sabara'],
 'The Spirit':['Gabriel Macht','Samuel L. Jackson','Scarlett Johansson','Eva Mendes','Sarah Paulson'],
 'The Meg':['Rainn Wilson','Jason Statham','Ruby Rose','Li Bingbing'],
 'The Italian Job':['Mark Wahlberg','Charlize Theron','Edward Norton','Jason Statham','Donald Sutherland','Seth Green']
})
films['The Social Network'].push('Rashida Jones','Armie Hammer')
films['The Wolf of Wall Street'].push('Kyle Chandler','Cristin Milioti','Rob Reiner')
