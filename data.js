const stars='Leonardo DiCaprio|Zendaya|Tom Hanks|Margot Robbie|Ryan Gosling|Anne Hathaway|Keanu Reeves|Emma Stone|Denzel Washington|Scarlett Johansson|Matt Damon|Natalie Portman|Tom Cruise|Julia Roberts|Samuel L. Jackson|Jennifer Lawrence'.split('|')
const films={}
for(const row of `Titanic|0|Kate Winslet|Billy Zane|Kathy Bates|Bill Paxton
The Wolf of Wall Street|0|3|Jonah Hill|Matthew McConaughey|Jon Bernthal
Inception|0|Tom Hardy|Cillian Murphy|Joseph Gordon-Levitt|Elliot Page|Marion Cotillard|Michael Caine|Ken Watanabe
Catch Me If You Can|0|2|Amy Adams|Christopher Walken|Martin Sheen
The Departed|0|10|Jack Nicholson|Mark Wahlberg|Alec Baldwin|Martin Sheen|Vera Farmiga
Django Unchained|0|14|Jamie Foxx|Christoph Waltz|Kerry Washington
Once Upon a Time in Hollywood|0|3|Brad Pitt|Al Pacino|Austin Butler|Dakota Fanning|Sydney Sweeney
Don't Look Up|0|15|Meryl Streep|Timothée Chalamet|Jonah Hill|Cate Blanchett|Ariana Grande|Chris Evans
The Revenant|0|Tom Hardy|Will Poulter|Domhnall Gleeson
Shutter Island|0|Mark Ruffalo|Ben Kingsley|Michelle Williams
The Great Gatsby|0|Tobey Maguire|Carey Mulligan|Joel Edgerton
Killers of the Flower Moon|0|Robert De Niro|Lily Gladstone|Brendan Fraser|Jesse Plemons
The Aviator|0|Cate Blanchett|Kate Beckinsale|Jude Law|Alec Baldwin
Gangs of New York|0|Daniel Day-Lewis|Cameron Diaz|Liam Neeson
Dune|1|Timothée Chalamet|Oscar Isaac|Rebecca Ferguson|Jason Momoa|Josh Brolin|Dave Bautista|Stellan Skarsgård|Javier Bardem
Dune: Part Two|1|Timothée Chalamet|Florence Pugh|Austin Butler|Rebecca Ferguson|Javier Bardem|Josh Brolin|Christopher Walken|Dave Bautista|Anya Taylor-Joy
Challengers|1|Mike Faist|Josh O'Connor
The Greatest Showman|1|Hugh Jackman|Zac Efron|Michelle Williams|Rebecca Ferguson
Spider-Man: Homecoming|1|Tom Holland|Robert Downey Jr.|Michael Keaton|Marisa Tomei|Jon Favreau|Chris Evans|Donald Glover
Spider-Man: Far From Home|1|Tom Holland|14|Jake Gyllenhaal|Jon Favreau|Marisa Tomei|Cobie Smulders
Spider-Man: No Way Home|1|Tom Holland|Tobey Maguire|Andrew Garfield|Willem Dafoe|Benedict Cumberbatch|Jamie Foxx|Marisa Tomei|Alfred Molina
Malcolm & Marie|1|John David Washington
Smallfoot|1|Channing Tatum|Danny DeVito|James Corden
Forrest Gump|2|Robin Wright|Gary Sinise|Sally Field
Saving Private Ryan|2|10|Vin Diesel|Giovanni Ribisi|Bryan Cranston|Paul Giamatti
Toy Story|2|Tim Allen|Don Rickles|Wallace Shawn
Toy Story 4|2|6|Tim Allen|Jordan Peele|Keegan-Michael Key|Annie Potts
Cast Away|2|Helen Hunt|Chris Noth
You've Got Mail|2|Meg Ryan|Greg Kinnear
Sleepless in Seattle|2|Meg Ryan|Bill Pullman
The Green Mile|2|Michael Clarke Duncan|Sam Rockwell|David Morse
The Terminal|2|Catherine Zeta-Jones|Stanley Tucci
Philadelphia|2|8|Antonio Banderas
The Post|2|Meryl Streep|Bob Odenkirk|Sarah Paulson
Elvis|2|Austin Butler|Olivia DeJonge
Apollo 13|2|Kevin Bacon|Bill Paxton|Gary Sinise|Ed Harris
A League of Their Own|2|Geena Davis|Madonna|Rosie O'Donnell
Charlie Wilson's War|2|13|Philip Seymour Hoffman|Amy Adams
Cloud Atlas|2|Halle Berry|Hugh Grant|Hugo Weaving
Barbie|3|4|America Ferrera|Will Ferrell|Simu Liu|Michael Cera|Kate McKinnon|John Cena|Emma Mackey|Dua Lipa|Helen Mirren
The Big Short|3|4|Brad Pitt|Christian Bale|Steve Carell|Selena Gomez
Babylon|3|Brad Pitt|Diego Calva|Tobey Maguire
I, Tonya|3|Sebastian Stan|Allison Janney
Suicide Squad|3|Will Smith|Jared Leto|Viola Davis|Joel Kinnaman|Ben Affleck
The Suicide Squad|3|John Cena|Idris Elba|Viola Davis|Joel Kinnaman|Sylvester Stallone|Pete Davidson
Birds of Prey|3|Ewan McGregor|Mary Elizabeth Winstead
Focus|3|Will Smith
Bombshell|3|Charlize Theron|Nicole Kidman|John Lithgow
Amsterdam|3|Christian Bale|John David Washington|Robert De Niro|Anya Taylor-Joy|Taylor Swift|Chris Rock|Zoe Saldaña
La La Land|4|7|John Legend|J.K. Simmons
Crazy, Stupid, Love|4|7|Steve Carell|Julianne Moore|Kevin Bacon|Marisa Tomei
Gangster Squad|4|7|Josh Brolin|Sean Penn
The Notebook|4|Rachel McAdams|James Garner
Drive|4|Carey Mulligan|Oscar Isaac|Bryan Cranston|Albert Brooks
Blade Runner 2049|4|Harrison Ford|Ana de Armas|Jared Leto|Dave Bautista|Robin Wright
The Fall Guy|4|Emily Blunt|Aaron Taylor-Johnson|Hannah Waddingham
The Gray Man|4|Ana de Armas|Chris Evans|Regé-Jean Page
The Nice Guys|4|Russell Crowe|Kim Basinger
First Man|4|Claire Foy|Jason Clarke
Remember the Titans|4|8|Hayden Panettiere
The Place Beyond the Pines|4|Bradley Cooper|Eva Mendes|Ray Liotta
Interstellar|5|10|Matthew McConaughey|Jessica Chastain|Michael Caine|Timothée Chalamet|Casey Affleck
The Dark Knight Rises|5|Christian Bale|Tom Hardy|Gary Oldman|Michael Caine|Morgan Freeman|Joseph Gordon-Levitt|Cillian Murphy|Marion Cotillard
The Devil Wears Prada|5|Meryl Streep|Emily Blunt|Stanley Tucci
Les Misérables|5|Hugh Jackman|Russell Crowe|Amanda Seyfried|Eddie Redmayne|Helena Bonham Carter
The Princess Diaries|5|Julie Andrews|Mandy Moore
Ocean's Eight|5|Sandra Bullock|Cate Blanchett|Rihanna|Awkwafina|Sarah Paulson|Helena Bonham Carter
The Intern|5|Robert De Niro|Anders Holm
Brokeback Mountain|5|Heath Ledger|Jake Gyllenhaal|Michelle Williams
Get Smart|5|Steve Carell|Dwayne Johnson|Alan Arkin
Alice in Wonderland|5|Johnny Depp|Helena Bonham Carter|Mia Wasikowska|Alan Rickman
The Matrix|6|Laurence Fishburne|Carrie-Anne Moss|Hugo Weaving
The Matrix Resurrections|6|Carrie-Anne Moss|Jessica Henwick|Neil Patrick Harris
John Wick|6|Willem Dafoe|Ian McShane|Lance Reddick
John Wick: Chapter 2|6|Laurence Fishburne|Ian McShane|Common
John Wick: Chapter 3 – Parabellum|6|Halle Berry|Laurence Fishburne|Ian McShane
John Wick: Chapter 4|6|Donnie Yen|Bill Skarsgård|Ian McShane|Laurence Fishburne
Speed|6|Sandra Bullock|Dennis Hopper
The Lake House|6|Sandra Bullock
The Devil's Advocate|6|Al Pacino|Charlize Theron
Constantine|6|Rachel Weisz|Tilda Swinton|Shia LaBeouf
Point Break|6|Patrick Swayze|Gary Busey
Something's Gotta Give|6|Jack Nicholson|Diane Keaton
The Amazing Spider-Man|7|Andrew Garfield|Sally Field|Martin Sheen|Rhys Ifans
The Amazing Spider-Man 2|7|Andrew Garfield|Jamie Foxx|Paul Giamatti
Easy A|7|Stanley Tucci|Patricia Clarkson|Penn Badgley
Superbad|7|Jonah Hill|Michael Cera|Seth Rogen|Bill Hader
Zombieland|7|Woody Harrelson|Jesse Eisenberg|Bill Murray|Abigail Breslin
The Help|7|Viola Davis|Octavia Spencer|Jessica Chastain|Allison Janney
Poor Things|7|Willem Dafoe|Mark Ruffalo|Ramy Youssef
Birdman|7|Michael Keaton|Edward Norton|Naomi Watts|Zach Galifianakis
The Favourite|7|Rachel Weisz|Olivia Colman|Nicholas Hoult
Cruella|7|Emma Thompson|Mark Strong
Training Day|8|Ethan Hawke|Eva Mendes|Snoop Dogg
The Equalizer|8|Chloë Grace Moretz|David Harbour
The Equalizer 3|8|Dakota Fanning
Man on Fire|8|Dakota Fanning|Christopher Walken
American Gangster|8|Russell Crowe|Idris Elba|Josh Brolin
Gladiator II|8|Paul Mescal|Pedro Pascal|Connie Nielsen
The Pelican Brief|8|13|Stanley Tucci
Fences|8|Viola Davis
Inside Man|8|Jodie Foster|Clive Owen|Willem Dafoe
The Magnificent Seven|8|Chris Pratt|Ethan Hawke
Flight|8|Don Cheadle|John Goodman
The Book of Eli|8|Gary Oldman|Mila Kunis
The Prestige|9|Hugh Jackman|Christian Bale|Michael Caine|David Bowie|Rebecca Hall
Lost in Translation|9|Bill Murray|Anna Faris
Her|9|Joaquin Phoenix|Amy Adams|Chris Pratt|Rooney Mara|Olivia Wilde
Marriage Story|9|Adam Driver|Laura Dern|Ray Liotta
Jojo Rabbit|9|Sam Rockwell|Taika Waititi|Rebel Wilson
Lucy|9|Morgan Freeman
The Other Boleyn Girl|9|11|Eric Bana
Black Widow|9|Florence Pugh|David Harbour|Rachel Weisz
Iron Man 2|9|14|Robert Downey Jr.|Don Cheadle|Gwyneth Paltrow|Sam Rockwell|Jon Favreau
The Avengers|9|14|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo|Jeremy Renner|Tom Hiddleston|Cobie Smulders
Avengers: Age of Ultron|9|14|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo|Jeremy Renner|Elizabeth Olsen|Aaron Taylor-Johnson|Paul Bettany|James Spader
Avengers: Infinity War|9|14|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo|Tom Holland|Benedict Cumberbatch|Chris Pratt|Zoe Saldaña|Josh Brolin|Elizabeth Olsen|Sebastian Stan|Chadwick Boseman|Tom Hiddleston|Dave Bautista|Vin Diesel|Bradley Cooper
Avengers: Endgame|9|14|11|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo|Tom Holland|Benedict Cumberbatch|Chris Pratt|Zoe Saldaña|Josh Brolin|Jeremy Renner|Paul Rudd|Brie Larson|Elizabeth Olsen|Sebastian Stan|Chadwick Boseman|Bradley Cooper|Karen Gillan|Don Cheadle
Captain America: Civil War|9|Robert Downey Jr.|Chris Evans|Tom Holland|Chadwick Boseman|Elizabeth Olsen|Paul Rudd|Anthony Mackie|Sebastian Stan|Jeremy Renner
Captain America: The Winter Soldier|9|14|Chris Evans|Anthony Mackie|Sebastian Stan|Robert Redford
Oppenheimer|10|Cillian Murphy|Emily Blunt|Florence Pugh|Robert Downey Jr.|Gary Oldman|Josh Hartnett|Rami Malek|Casey Affleck
Good Will Hunting|10|Robin Williams|Ben Affleck|Casey Affleck|Minnie Driver
The Martian|10|Jessica Chastain|Sebastian Stan|Donald Glover|Jeff Daniels|Sean Bean|Chiwetel Ejiofor
The Bourne Identity|10|Franka Potente|Clive Owen|Brian Cox
Ocean's Eleven|10|13|Brad Pitt|George Clooney|Don Cheadle|Andy Garcia|Casey Affleck
Ocean's Twelve|10|13|Brad Pitt|George Clooney|Catherine Zeta-Jones|Don Cheadle
Ocean's Thirteen|10|Brad Pitt|George Clooney|Al Pacino|Don Cheadle
Ford v Ferrari|10|Christian Bale|Jon Bernthal
Air|10|Ben Affleck|Viola Davis|Jason Bateman
The Talented Mr. Ripley|10|Jude Law|Gwyneth Paltrow|Cate Blanchett
Black Swan|11|Mila Kunis|Winona Ryder|Vincent Cassel
V for Vendetta|11|Hugo Weaving|John Hurt
Léon: The Professional|11|Gary Oldman|Jean Reno
Thor|11|Chris Hemsworth|Tom Hiddleston|Anthony Hopkins|Idris Elba|Kat Dennings|Jeremy Renner
Thor: The Dark World|11|Chris Hemsworth|Tom Hiddleston|Anthony Hopkins|Idris Elba
Thor: Love and Thunder|11|10|Chris Hemsworth|Christian Bale|Chris Pratt|Tessa Thompson|Russell Crowe|Taika Waititi
Star Wars: Episode I – The Phantom Menace|11|14|Liam Neeson|Ewan McGregor|Keira Knightley
Star Wars: Episode II – Attack of the Clones|11|14|Ewan McGregor|Hayden Christensen|Christopher Lee
Star Wars: Episode III – Revenge of the Sith|11|14|Ewan McGregor|Hayden Christensen|Christopher Lee
Closer|11|13|Jude Law|Clive Owen
Annihilation|11|Oscar Isaac|Tessa Thompson
Top Gun|12|Val Kilmer|Meg Ryan|Anthony Edwards
Top Gun: Maverick|12|Miles Teller|Jennifer Connelly|Glen Powell|Val Kilmer|Jon Hamm|Ed Harris
Mission: Impossible|12|Jon Voight|Ving Rhames
Mission: Impossible – Fallout|12|Henry Cavill|Rebecca Ferguson|Simon Pegg|Ving Rhames|Alec Baldwin|Vanessa Kirby
Mission: Impossible – Ghost Protocol|12|Simon Pegg|Jeremy Renner|Paula Patton
Edge of Tomorrow|12|Emily Blunt|Bill Paxton
Minority Report|12|Colin Farrell|Max von Sydow
Collateral|12|Jamie Foxx|Mark Ruffalo|Jada Pinkett Smith
Rain Man|12|Dustin Hoffman
A Few Good Men|12|Jack Nicholson|Demi Moore|Kevin Bacon
Jerry Maguire|12|Renée Zellweger|Cuba Gooding Jr.
Tropic Thunder|12|Ben Stiller|Robert Downey Jr.|Jack Black|Matthew McConaughey
Interview with the Vampire|12|Brad Pitt|Kirsten Dunst|Antonio Banderas
Eyes Wide Shut|12|Nicole Kidman
Pretty Woman|13|Richard Gere|Jason Alexander
Notting Hill|13|Hugh Grant|Rhys Ifans
Erin Brockovich|13|Albert Finney|Aaron Eckhart
Ticket to Paradise|13|George Clooney|Kaitlyn Dever
Wonder|13|Owen Wilson|Jacob Tremblay
My Best Friend's Wedding|13|Cameron Diaz|Rupert Everett
Hook|13|Robin Williams|Dustin Hoffman
Pulp Fiction|14|John Travolta|Uma Thurman|Bruce Willis|Harvey Keitel
The Hateful Eight|14|Kurt Russell|Channing Tatum|Jennifer Jason Leigh|Tim Roth
Jurassic Park|14|Laura Dern|Sam Neill|Jeff Goldblum
The Incredibles|14|Craig T. Nelson|Holly Hunter
Captain Marvel|14|Brie Larson|Jude Law|Ben Mendelsohn
Kingsman: The Secret Service|14|Colin Firth|Taron Egerton|Michael Caine
Unbreakable|14|Bruce Willis|Robin Wright
The Hunger Games|15|Josh Hutcherson|Liam Hemsworth|Woody Harrelson|Elizabeth Banks|Stanley Tucci|Donald Sutherland
The Hunger Games: Catching Fire|15|Josh Hutcherson|Liam Hemsworth|Woody Harrelson|Elizabeth Banks|Stanley Tucci|Philip Seymour Hoffman|Sam Claflin
Silver Linings Playbook|15|Bradley Cooper|Robert De Niro|Chris Tucker
American Hustle|15|Bradley Cooper|Christian Bale|Amy Adams|Jeremy Renner|Robert De Niro
Joy|15|Bradley Cooper|Robert De Niro
Passengers|15|Chris Pratt|Michael Sheen|Laurence Fishburne
X-Men: First Class|15|James McAvoy|Michael Fassbender|Kevin Bacon|Nicholas Hoult|Hugh Jackman
X-Men: Days of Future Past|15|James McAvoy|Michael Fassbender|Hugh Jackman|Halle Berry|Ian McKellen|Patrick Stewart|Nicholas Hoult
No Hard Feelings|15|Andrew Barth Feldman|Matthew Broderick
The Dark Knight|Christian Bale|Heath Ledger|Gary Oldman|Morgan Freeman|Michael Caine|Aaron Eckhart|Cillian Murphy
Batman Begins|Christian Bale|Liam Neeson|Michael Caine|Cillian Murphy|Gary Oldman|Morgan Freeman
Fight Club|Brad Pitt|Edward Norton|Helena Bonham Carter
Se7en|Brad Pitt|Morgan Freeman|Gwyneth Paltrow
Joker|Joaquin Phoenix|Robert De Niro|Zazie Beetz
Spider-Man|Tobey Maguire|Kirsten Dunst|Willem Dafoe|James Franco|J.K. Simmons
Spider-Man 2|Tobey Maguire|Kirsten Dunst|Alfred Molina|James Franco|J.K. Simmons
Guardians of the Galaxy|Chris Pratt|Zoe Saldaña|Dave Bautista|Vin Diesel|Bradley Cooper|Karen Gillan
Deadpool & Wolverine|Ryan Reynolds|Hugh Jackman|Chris Evans|Channing Tatum|Jennifer Garner
Avatar|Sam Worthington|Zoe Saldaña|Sigourney Weaver|Michelle Rodriguez
Avatar: The Way of Water|Sam Worthington|Kate Winslet|Zoe Saldaña|Sigourney Weaver
The Batman|Robert Pattinson|Zoë Kravitz|Colin Farrell|Paul Dano|Jeffrey Wright
Knives Out|Daniel Craig|Ana de Armas|Chris Evans|Jamie Lee Curtis|Michael Shannon
Glass Onion|Daniel Craig|Edward Norton|Dave Bautista|Kate Hudson|Janelle Monáe
Little Women|Saoirse Ronan|Timothée Chalamet|Florence Pugh|Emma Watson|Laura Dern|Meryl Streep
Wicked|Cynthia Erivo|Ariana Grande|Michelle Yeoh|Jeff Goldblum|Jonathan Bailey
The Social Network|Jesse Eisenberg|Andrew Garfield|Justin Timberlake|Dakota Johnson
Whiplash|Miles Teller|J.K. Simmons|Paul Reiser
Gladiator|Russell Crowe|Joaquin Phoenix|Connie Nielsen
The Shawshank Redemption|Tim Robbins|Morgan Freeman|Clancy Brown
Pirates of the Caribbean: The Curse of the Black Pearl|Johnny Depp|Keira Knightley|Orlando Bloom|Geoffrey Rush
Harry Potter and the Sorcerer's Stone|Daniel Radcliffe|Emma Watson|Rupert Grint|Alan Rickman|Maggie Smith
Harry Potter and the Prisoner of Azkaban|Daniel Radcliffe|Emma Watson|Rupert Grint|Alan Rickman|Gary Oldman
Harry Potter and the Goblet of Fire|Daniel Radcliffe|Emma Watson|Rupert Grint|Robert Pattinson|Ralph Fiennes|Gary Oldman
The Lord of the Rings: The Fellowship of the Ring|Orlando Bloom|Ian McKellen|Elijah Wood|Viggo Mortensen|Cate Blanchett|Hugo Weaving|Sean Bean
Everything Everywhere All at Once|Michelle Yeoh|Ke Huy Quan|Jamie Lee Curtis|Stephanie Hsu
The Super Mario Bros. Movie|Chris Pratt|Anya Taylor-Joy|Jack Black|Seth Rogen|Charlie Day
Shrek|Mike Myers|Eddie Murphy|Cameron Diaz|John Lithgow
Jumanji: Welcome to the Jungle|Dwayne Johnson|Kevin Hart|Jack Black|Karen Gillan
Free Guy|Ryan Reynolds|Jodie Comer|Taika Waititi|Channing Tatum|Chris Evans
The Proposal|Ryan Reynolds|Sandra Bullock|Betty White
Gravity|Sandra Bullock|George Clooney
The Lost City|Sandra Bullock|Channing Tatum|Brad Pitt|Daniel Radcliffe`.split('\n')){
const [name,...cast]=row.split('|');films[name]=cast.map(a=>stars[a]||a)
}
const beatles=['Paul McCartney','George Harrison','Ringo Starr','John Lennon']
const band='The Beatles',bacon='Kevin Bacon'
Object.assign(films,{
 "A Hard Day's Night":[...beatles,'Wilfrid Brambell'],
 "Help!":[...beatles,'Eleanor Bron','Leo McKern'],
 "Pirates of the Caribbean: Dead Men Tell No Tales":['Paul McCartney','Johnny Depp','Javier Bardem','Orlando Bloom','Keira Knightley','Geoffrey Rush','Kaya Scodelario','Brenton Thwaites'],
 "Give My Regards to Broad Street":['Paul McCartney','Ringo Starr','Linda McCartney','Tracey Ullman','Barbara Bach'],
 "Into the Woods":['Tracey Ullman','Emily Blunt','James Corden','Meryl Streep','Johnny Depp','Anna Kendrick','Chris Pine'],
 "Monty Python's Life of Brian":['George Harrison','John Cleese','Graham Chapman','Eric Idle','Michael Palin','Terry Jones','Terry Gilliam'],
 "Shanghai Surprise":['George Harrison','Madonna','Sean Penn'],
 "Shrek 2":['John Cleese','Mike Myers','Eddie Murphy','Cameron Diaz','Antonio Banderas','Julie Andrews','Rupert Everett','Jennifer Saunders'],
 "Caveman":['Ringo Starr','Barbara Bach','Dennis Quaid','Shelley Long','John Matuszak'],
 "The Parent Trap":['Dennis Quaid','Lindsay Lohan','Natasha Richardson','Elaine Hendrix'],
 "The Day After Tomorrow":['Dennis Quaid','Jake Gyllenhaal','Emmy Rossum','Ian Holm'],
 "The Magic Christian":['Ringo Starr','Peter Sellers','John Cleese','Graham Chapman','Christopher Lee','Raquel Welch'],
 "How I Won the War":['John Lennon','Michael Crawford','Michael Hordern','Roy Kinnear'],
 "Hello, Dolly!":['Michael Crawford','Barbra Streisand','Walter Matthau','Louis Armstrong'],
 "Meet the Fockers":['Barbra Streisand','Ben Stiller','Robert De Niro','Dustin Hoffman','Owen Wilson','Blythe Danner'],
 "Watership Down":['Michael Hordern','John Hurt','Richard Briers','Roy Kinnear'],
 "Footloose":[bacon,'John Lithgow','Lori Singer','Sarah Jessica Parker','Dianne Wiest'],
 "Mystic River":[bacon,'Sean Penn','Tim Robbins','Laurence Fishburne','Marcia Gay Harden','Laura Linney'],
 "The River Wild":[bacon,'Meryl Streep','John C. Reilly','David Strathairn'],
 "Flatliners":[bacon,'Julia Roberts','Kiefer Sutherland','William Baldwin'],
 "Sleepers":[bacon,'Robert De Niro','Brad Pitt','Dustin Hoffman','Jason Patric'],
 "Black Mass":[bacon,'Johnny Depp','Benedict Cumberbatch','Joel Edgerton','Dakota Johnson'],
 "Hollow Man":[bacon,'Josh Brolin','Elisabeth Shue'],
 "Leave the World Behind":[bacon,'Julia Roberts','Ethan Hawke','Mahershala Ali'],
 "Patriots Day":[bacon,'Mark Wahlberg','John Goodman','J.K. Simmons','Michelle Monaghan']
})
