CREATE TABLE public.ipl2015_squad_players (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Batsman', 'Bowler', 'All-rounder', 'Wicket-keeper')),
  franchise_code TEXT NOT NULL CHECK (franchise_code IN ('CSK', 'MI', 'RCB', 'KKR', 'RR', 'SRH', 'DD', 'KXIP')),
  overseas BOOLEAN NOT NULL DEFAULT false,
  captain BOOLEAN NOT NULL DEFAULT false
);
GRANT ALL ON public.ipl2015_squad_players TO service_role;
ALTER TABLE public.ipl2015_squad_players ENABLE ROW LEVEL SECURITY;

INSERT INTO public.ipl2015_squad_players (id, name, role, franchise_code, overseas, captain) VALUES
('csk-suresh-raina', 'Suresh Raina', 'Batsman', 'CSK', false, false),
('csk-mithun-manhas', 'Mithun Manhas', 'Batsman', 'CSK', false, false),
('csk-faf-du-plessis', 'Faf du Plessis', 'Batsman', 'CSK', true, false),
('csk-brendon-mccullum', 'Brendon McCullum', 'Wicket-keeper', 'CSK', true, false),
('csk-michael-hussey', 'Michael Hussey', 'Batsman', 'CSK', true, false),
('csk-baba-aparajith', 'Baba Aparajith', 'All-rounder', 'CSK', false, false),
('csk-ravindra-jadeja', 'Ravindra Jadeja', 'All-rounder', 'CSK', false, false),
('csk-dwayne-bravo', 'Dwayne Bravo', 'All-rounder', 'CSK', true, false),
('csk-dwayne-smith', 'Dwayne Smith', 'All-rounder', 'CSK', true, false),
('csk-irfan-pathan', 'Irfan Pathan', 'All-rounder', 'CSK', false, false),
('csk-andrew-tye', 'Andrew Tye', 'Bowler', 'CSK', true, false),
('csk-eklavya-dwivedi', 'Eklavya Dwivedi', 'Wicket-keeper', 'CSK', false, false),
('csk-ms-dhoni', 'MS Dhoni', 'Wicket-keeper', 'CSK', false, true),
('csk-ankush-bains', 'Ankush Bains', 'Wicket-keeper', 'CSK', false, false),
('csk-pawan-negi', 'Pawan Negi', 'All-rounder', 'CSK', false, false),
('csk-ishwar-pandey', 'Ishwar Pandey', 'Bowler', 'CSK', false, false),
('csk-mohit-sharma', 'Mohit Sharma', 'Bowler', 'CSK', false, false),
('csk-pratyush-singh', 'Pratyush Singh', 'Batsman', 'CSK', false, false),
('csk-matt-henry', 'Matt Henry', 'Bowler', 'CSK', true, false),
('csk-ronit-more', 'Ronit More', 'Bowler', 'CSK', false, false),
('csk-rahul-sharma', 'Rahul Sharma', 'Bowler', 'CSK', false, false),
('csk-ashish-nehra', 'Ashish Nehra', 'Bowler', 'CSK', false, false),
('csk-samuel-badree', 'Samuel Badree', 'Bowler', 'CSK', true, false),
('csk-kyle-abbott', 'Kyle Abbott', 'Bowler', 'CSK', true, false),
('csk-ravichandran-ashwin', 'Ravichandran Ashwin', 'Bowler', 'CSK', false, false),
('mi-aaron-finch', 'Aaron Finch', 'Batsman', 'MI', true, false),
('mi-siddhesh-lad', 'Siddhesh Lad', 'Batsman', 'MI', false, false),
('mi-ambati-rayudu', 'Ambati Rayudu', 'Batsman', 'MI', false, false),
('mi-unmukt-chand', 'Unmukt Chand', 'Batsman', 'MI', false, false),
('mi-rohit-sharma', 'Rohit Sharma', 'Batsman', 'MI', false, true),
('mi-lendl-simmons', 'Lendl Simmons', 'Batsman', 'MI', true, false),
('mi-aiden-blizzard', 'Aiden Blizzard', 'Batsman', 'MI', true, false),
('mi-colin-munro', 'Colin Munro', 'Batsman', 'MI', true, false),
('mi-alex-hales', 'Alex Hales', 'Batsman', 'MI', true, false),
('mi-nitish-rana', 'Nitish Rana', 'Batsman', 'MI', false, false),
('mi-shreyas-gopal', 'Shreyas Gopal', 'Bowler', 'MI', false, false),
('mi-kieron-pollard', 'Kieron Pollard', 'All-rounder', 'MI', true, false),
('mi-corey-anderson', 'Corey Anderson', 'All-rounder', 'MI', true, false),
('mi-hardik-pandya', 'Hardik Pandya', 'All-rounder', 'MI', false, false),
('mi-aditya-tare', 'Aditya Tare', 'Wicket-keeper', 'MI', false, false),
('mi-parthiv-patel', 'Parthiv Patel', 'Wicket-keeper', 'MI', false, false),
('mi-harbhajan-singh', 'Harbhajan Singh', 'Bowler', 'MI', false, false),
('mi-josh-hazlewood', 'Josh Hazlewood', 'Bowler', 'MI', true, false),
('mi-jasprit-bumrah', 'Jasprit Bumrah', 'Bowler', 'MI', false, false),
('mi-jagadeesha-suchith', 'Jagadeesha Suchith', 'Bowler', 'MI', false, false),
('mi-vinay-kumar', 'Vinay Kumar', 'Bowler', 'MI', false, false),
('mi-pragyan-ojha', 'Pragyan Ojha', 'Bowler', 'MI', false, false),
('mi-pawan-suyal', 'Pawan Suyal', 'Bowler', 'MI', false, false),
('mi-mitchell-mcclenaghan', 'Mitchell McClenaghan', 'Bowler', 'MI', true, false),
('mi-marchant-de-lange', 'Marchant de Lange', 'Bowler', 'MI', true, false),
('mi-lasith-malinga', 'Lasith Malinga', 'Bowler', 'MI', true, false),
('mi-abhimanyu-mithun', 'Abhimanyu Mithun', 'Bowler', 'MI', false, false),
('mi-akshay-wakhare', 'Akshay Wakhare', 'Bowler', 'MI', false, false),
('mi-ben-hilfenhaus', 'Ben Hilfenhaus', 'Bowler', 'MI', true, false),
('rcb-mandeep-singh', 'Mandeep Singh', 'Batsman', 'RCB', false, false),
('rcb-rilee-rossouw', 'Rilee Rossouw', 'Batsman', 'RCB', true, false),
('rcb-virat-kohli', 'Virat Kohli', 'Batsman', 'RCB', false, true),
('rcb-subramaniam-badrinath', 'Subramaniam Badrinath', 'Batsman', 'RCB', false, false),
('rcb-nic-maddinson', 'Nic Maddinson', 'Batsman', 'RCB', true, false),
('rcb-sarfaraz-khan', 'Sarfaraz Khan', 'Batsman', 'RCB', false, false),
('rcb-chris-gayle', 'Chris Gayle', 'Batsman', 'RCB', true, false),
('rcb-vijay-zol', 'Vijay Zol', 'Batsman', 'RCB', false, false),
('rcb-shishir-bhavane', 'Shishir Bhavane', 'Batsman', 'RCB', false, false),
('rcb-darren-sammy', 'Darren Sammy', 'All-rounder', 'RCB', true, false),
('rcb-david-wiese', 'David Wiese', 'All-rounder', 'RCB', true, false),
('rcb-jalaj-saxena', 'Jalaj Saxena', 'All-rounder', 'RCB', false, false),
('rcb-yogesh-takawale', 'Yogesh Takawale', 'Wicket-keeper', 'RCB', false, false),
('rcb-ab-de-villiers', 'AB de Villiers', 'Wicket-keeper', 'RCB', true, false),
('rcb-dinesh-karthik', 'Dinesh Karthik', 'Wicket-keeper', 'RCB', false, false),
('rcb-manvinder-bisla', 'Manvinder Bisla', 'Wicket-keeper', 'RCB', false, false),
('rcb-ashok-dinda', 'Ashok Dinda', 'Bowler', 'RCB', false, false),
('rcb-yuzvendra-chahal', 'Yuzvendra Chahal', 'Bowler', 'RCB', false, false),
('rcb-sreenath-aravind', 'Sreenath Aravind', 'Bowler', 'RCB', false, false),
('rcb-harshal-patel', 'Harshal Patel', 'Bowler', 'RCB', false, false),
('rcb-iqbal-abdulla', 'Iqbal Abdulla', 'Bowler', 'RCB', false, false),
('rcb-abu-nechim', 'Abu Nechim', 'Bowler', 'RCB', false, false),
('rcb-varun-aaron', 'Varun Aaron', 'Bowler', 'RCB', false, false),
('rcb-mitchell-starc', 'Mitchell Starc', 'Bowler', 'RCB', true, false),
('rcb-sean-abbott', 'Sean Abbott', 'Bowler', 'RCB', true, false),
('rcb-sandeep-warrier', 'Sandeep Warrier', 'Bowler', 'RCB', false, false),
('rcb-adam-milne', 'Adam Milne', 'Bowler', 'RCB', true, false),
('kkr-gautam-gambhir', 'Gautam Gambhir', 'Batsman', 'KKR', false, true),
('kkr-manish-pandey', 'Manish Pandey', 'Batsman', 'KKR', false, false),
('kkr-suryakumar-yadav', 'Suryakumar Yadav', 'Batsman', 'KKR', false, false),
('kkr-vaibhav-rawal', 'Vaibhav Rawal', 'Batsman', 'KKR', false, false),
('kkr-chris-lynn', 'Chris Lynn', 'Batsman', 'KKR', true, false),
('kkr-robin-uthappa', 'Robin Uthappa', 'Wicket-keeper', 'KKR', false, false),
('kkr-sheldon-jackson', 'Sheldon Jackson', 'Wicket-keeper', 'KKR', false, false),
('kkr-yusuf-pathan', 'Yusuf Pathan', 'All-rounder', 'KKR', false, false),
('kkr-andre-russell', 'Andre Russell', 'All-rounder', 'KKR', true, false),
('kkr-shakib-al-hasan', 'Shakib Al Hasan', 'All-rounder', 'KKR', true, false),
('kkr-ryan-ten-doeschate', 'Ryan ten Doeschate', 'All-rounder', 'KKR', true, false),
('kkr-azhar-mahmood', 'Azhar Mahmood', 'All-rounder', 'KKR', true, false),
('kkr-johan-botha', 'Johan Botha', 'All-rounder', 'KKR', true, false),
('kkr-sumit-narwal', 'Sumit Narwal', 'All-rounder', 'KKR', false, false),
('kkr-aditya-garhwal', 'Aditya Garhwal', 'All-rounder', 'KKR', false, false),
('kkr-james-neesham', 'James Neesham', 'All-rounder', 'KKR', true, false),
('kkr-sunil-narine', 'Sunil Narine', 'Bowler', 'KKR', true, false),
('kkr-piyush-chawla', 'Piyush Chawla', 'Bowler', 'KKR', false, false),
('kkr-brad-hogg', 'Brad Hogg', 'Bowler', 'KKR', true, false),
('kkr-morne-morkel', 'Morne Morkel', 'Bowler', 'KKR', true, false),
('kkr-pat-cummins', 'Pat Cummins', 'Bowler', 'KKR', true, false),
('kkr-umesh-yadav', 'Umesh Yadav', 'Bowler', 'KKR', false, false),
('kkr-kuldeep-yadav', 'Kuldeep Yadav', 'Bowler', 'KKR', false, false),
('kkr-kc-cariappa', 'KC Cariappa', 'Bowler', 'KKR', false, false),
('kkr-veer-pratap-singh', 'Veer Pratap Singh', 'Bowler', 'KKR', false, false),
('rr-ajinkya-rahane', 'Ajinkya Rahane', 'Batsman', 'RR', false, false),
('rr-karun-nair', 'Karun Nair', 'Batsman', 'RR', false, false),
('rr-steven-smith', 'Steven Smith', 'Batsman', 'RR', true, true),
('rr-sanju-samson', 'Sanju Samson', 'Wicket-keeper', 'RR', false, false),
('rr-dishant-yagnik', 'Dishant Yagnik', 'Wicket-keeper', 'RR', false, false),
('rr-shane-watson', 'Shane Watson', 'All-rounder', 'RR', true, true),
('rr-abhishek-nayar', 'Abhishek Nayar', 'All-rounder', 'RR', false, false),
('rr-ben-cutting', 'Ben Cutting', 'All-rounder', 'RR', true, false),
('rr-deepak-hooda', 'Deepak Hooda', 'All-rounder', 'RR', false, false),
('rr-james-faulkner', 'James Faulkner', 'All-rounder', 'RR', true, false),
('rr-rahul-tewatia', 'Rahul Tewatia', 'All-rounder', 'RR', false, false),
('rr-rajat-bhatia', 'Rajat Bhatia', 'All-rounder', 'RR', false, false),
('rr-stuart-binny', 'Stuart Binny', 'All-rounder', 'RR', false, false),
('rr-chris-morris', 'Chris Morris', 'All-rounder', 'RR', true, false),
('rr-dinesh-salunkhe', 'Dinesh Salunkhe', 'All-rounder', 'RR', false, false),
('rr-pardeep-sahu', 'Pardeep Sahu', 'All-rounder', 'RR', false, false),
('rr-sagar-trivedi', 'Sagar Trivedi', 'All-rounder', 'RR', false, false),
('rr-ankit-sharma', 'Ankit Sharma', 'Bowler', 'RR', false, false),
('rr-dhawal-kulkarni', 'Dhawal Kulkarni', 'Bowler', 'RR', false, false),
('rr-pravin-tambe', 'Pravin Tambe', 'Bowler', 'RR', false, false),
('rr-vikramjeet-malik', 'Vikramjeet Malik', 'Bowler', 'RR', false, false),
('rr-tim-southee', 'Tim Southee', 'Bowler', 'RR', true, false),
('rr-rusty-theron', 'Rusty Theron', 'Bowler', 'RR', true, false),
('rr-barinder-sran', 'Barinder Sran', 'Bowler', 'RR', false, false),
('rr-kane-richardson', 'Kane Richardson', 'Bowler', 'RR', true, false),
('srh-ricky-bhui', 'Ricky Bhui', 'Batsman', 'SRH', false, false),
('srh-shikhar-dhawan', 'Shikhar Dhawan', 'Batsman', 'SRH', false, false),
('srh-eoin-morgan', 'Eoin Morgan', 'Batsman', 'SRH', true, false),
('srh-kevin-pietersen', 'Kevin Pietersen', 'Batsman', 'SRH', true, false),
('srh-hanuma-vihari', 'Hanuma Vihari', 'Batsman', 'SRH', false, false),
('srh-david-warner', 'David Warner', 'Batsman', 'SRH', true, true),
('srh-kane-williamson', 'Kane Williamson', 'Batsman', 'SRH', true, false),
('srh-ravi-bopara', 'Ravi Bopara', 'All-rounder', 'SRH', true, false),
('srh-moisés-henriques', 'Moisés Henriques', 'All-rounder', 'SRH', true, false),
('srh-parvez-rasool', 'Parvez Rasool', 'All-rounder', 'SRH', false, false),
('srh-ashish-reddy', 'Ashish Reddy', 'All-rounder', 'SRH', false, false),
('srh-bipul-sharma', 'Bipul Sharma', 'All-rounder', 'SRH', false, false),
('srh-laxmi-ratan-shukla', 'Laxmi Ratan Shukla', 'All-rounder', 'SRH', false, false),
('srh-naman-ojha', 'Naman Ojha', 'Wicket-keeper', 'SRH', false, false),
('srh-kl-rahul', 'KL Rahul', 'Wicket-keeper', 'SRH', false, false),
('srh-trent-boult', 'Trent Boult', 'Bowler', 'SRH', true, false),
('srh-siddarth-kaul', 'Siddarth Kaul', 'Bowler', 'SRH', false, false),
('srh-bhuvneshwar-kumar', 'Bhuvneshwar Kumar', 'Bowler', 'SRH', false, false),
('srh-praveen-kumar', 'Praveen Kumar', 'Bowler', 'SRH', false, false),
('srh-chama-milind', 'Chama Milind', 'Bowler', 'SRH', false, false),
('srh-padmanabhan-prasanth', 'Padmanabhan Prasanth', 'Bowler', 'SRH', false, false),
('srh-ishant-sharma', 'Ishant Sharma', 'Bowler', 'SRH', false, false),
('srh-karn-sharma', 'Karn Sharma', 'Bowler', 'SRH', false, false),
('srh-dale-steyn', 'Dale Steyn', 'Bowler', 'SRH', true, false),
('dd-mayank-agarwal', 'Mayank Agarwal', 'Batsman', 'DD', false, false),
('dd-shreyas-iyer', 'Shreyas Iyer', 'Batsman', 'DD', false, false),
('dd-manoj-tiwary', 'Manoj Tiwary', 'Batsman', 'DD', false, false),
('dd-saurabh-tiwary', 'Saurabh Tiwary', 'Batsman', 'DD', false, false),
('dd-travis-head', 'Travis Head', 'Batsman', 'DD', true, false),
('dd-quinton-de-kock', 'Quinton de Kock', 'Wicket-keeper', 'DD', true, false),
('dd-kedar-jadhav', 'Kedar Jadhav', 'Wicket-keeper', 'DD', false, false),
('dd-chidhambaram-gautam', 'Chidhambaram Gautam', 'Wicket-keeper', 'DD', false, false),
('dd-srikar-bharat', 'Srikar Bharat', 'Wicket-keeper', 'DD', false, false),
('dd-jp-duminy', 'JP Duminy', 'All-rounder', 'DD', true, true),
('dd-angelo-mathews', 'Angelo Mathews', 'All-rounder', 'DD', true, false),
('dd-yuvraj-singh', 'Yuvraj Singh', 'All-rounder', 'DD', false, false),
('dd-albie-morkel', 'Albie Morkel', 'All-rounder', 'DD', true, false),
('dd-marcus-stoinis', 'Marcus Stoinis', 'All-rounder', 'DD', true, false),
('dd-nathan-coulter-nile', 'Nathan Coulter-Nile', 'Bowler', 'DD', true, false),
('dd-mohammed-shami', 'Mohammed Shami', 'Bowler', 'DD', false, false),
('dd-imran-tahir', 'Imran Tahir', 'Bowler', 'DD', true, false),
('dd-shahbaz-nadeem', 'Shahbaz Nadeem', 'Bowler', 'DD', false, false),
('dd-jayant-yadav', 'Jayant Yadav', 'Bowler', 'DD', false, false),
('dd-amit-mishra', 'Amit Mishra', 'Bowler', 'DD', false, false),
('dd-gurinder-sandhu', 'Gurinder Sandhu', 'Bowler', 'DD', true, false),
('dd-jaydev-unadkat', 'Jaydev Unadkat', 'Bowler', 'DD', false, false),
('dd-domnic-muthuswami', 'Domnic Muthuswami', 'Bowler', 'DD', false, false),
('dd-zaheer-khan', 'Zaheer Khan', 'Bowler', 'DD', false, false),
('dd-kk-jiyas', 'KK Jiyas', 'Bowler', 'DD', false, false),
('kxip-george-bailey', 'George Bailey', 'Batsman', 'KXIP', true, true),
('kxip-murali-vijay', 'Murali Vijay', 'Batsman', 'KXIP', false, false),
('kxip-david-miller', 'David Miller', 'Batsman', 'KXIP', true, false),
('kxip-gurkeerat-singh-mann', 'Gurkeerat Singh Mann', 'Batsman', 'KXIP', false, false),
('kxip-manan-vohra', 'Manan Vohra', 'Batsman', 'KXIP', false, false),
('kxip-shaun-marsh', 'Shaun Marsh', 'Batsman', 'KXIP', true, false),
('kxip-virender-sehwag', 'Virender Sehwag', 'Batsman', 'KXIP', false, true),
('kxip-wriddhiman-saha', 'Wriddhiman Saha', 'Wicket-keeper', 'KXIP', false, false),
('kxip-nikhil-naik', 'Nikhil Naik', 'Wicket-keeper', 'KXIP', false, false),
('kxip-axar-patel', 'Axar Patel', 'All-rounder', 'KXIP', false, false),
('kxip-glenn-maxwell', 'Glenn Maxwell', 'All-rounder', 'KXIP', true, false),
('kxip-shivam-sharma', 'Shivam Sharma', 'Bowler', 'KXIP', false, false),
('kxip-rishi-dhawan', 'Rishi Dhawan', 'All-rounder', 'KXIP', false, false),
('kxip-thisara-perera', 'Thisara Perera', 'All-rounder', 'KXIP', true, false),
('kxip-anureet-singh', 'Anureet Singh', 'Bowler', 'KXIP', false, false),
('kxip-beuran-hendricks', 'Beuran Hendricks', 'Bowler', 'KXIP', true, false),
('kxip-mitchell-johnson', 'Mitchell Johnson', 'Bowler', 'KXIP', true, false),
('kxip-karanveer-singh', 'Karanveer Singh', 'Bowler', 'KXIP', false, false),
('kxip-parvinder-awana', 'Parvinder Awana', 'Bowler', 'KXIP', false, false),
('kxip-sandeep-sharma', 'Sandeep Sharma', 'Bowler', 'KXIP', false, false),
('kxip-shardul-thakur', 'Shardul Thakur', 'Bowler', 'KXIP', false, false),
('kxip-yogesh-golwalkar', 'Yogesh Golwalkar', 'Bowler', 'KXIP', false, false);

CREATE TABLE public.ipl_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE CHECK (code ~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$'),
  max_players INTEGER NOT NULL CHECK (max_players BETWEEN 2 AND 4),
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'drafting', 'complete')),
  turn INTEGER NOT NULL DEFAULT 0,
  spun_franchise TEXT CHECK (spun_franchise IN ('CSK', 'MI', 'RCB', 'KKR', 'RR', 'SRH', 'DD', 'KXIP')),
  spin_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT ALL ON public.ipl_rooms TO service_role;
ALTER TABLE public.ipl_rooms ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.ipl_room_players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID NOT NULL REFERENCES public.ipl_rooms(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 20),
  slot INTEGER NOT NULL CHECK (slot BETWEEN 0 AND 3),
  token_hash TEXT NOT NULL CHECK (char_length(token_hash) = 64),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (room_id, slot),
  UNIQUE (room_id, token_hash)
);
GRANT ALL ON public.ipl_room_players TO service_role;
ALTER TABLE public.ipl_room_players ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX ipl_room_players_unique_name ON public.ipl_room_players (room_id, lower(name));

CREATE TABLE public.ipl_room_picks (
  id BIGSERIAL PRIMARY KEY,
  room_id UUID NOT NULL REFERENCES public.ipl_rooms(id) ON DELETE CASCADE,
  player_slot INTEGER NOT NULL,
  pick_number INTEGER NOT NULL CHECK (pick_number BETWEEN 0 AND 10),
  player_id TEXT NOT NULL REFERENCES public.ipl2015_squad_players(id),
  player_name TEXT NOT NULL,
  role TEXT NOT NULL,
  franchise_code TEXT NOT NULL,
  overseas BOOLEAN NOT NULL DEFAULT false,
  captain BOOLEAN NOT NULL DEFAULT false,
  picked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (room_id, player_id),
  UNIQUE (room_id, player_slot, pick_number)
);
GRANT ALL ON public.ipl_room_picks TO service_role;
GRANT ALL ON SEQUENCE public.ipl_room_picks_id_seq TO service_role;
ALTER TABLE public.ipl_room_picks ENABLE ROW LEVEL SECURITY;

CREATE FUNCTION public.create_ipl_room(p_name TEXT, p_max_players INTEGER, p_token_hash TEXT)
RETURNS TABLE (room_code TEXT, player_slot INTEGER)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_room_id UUID;
  v_code TEXT;
BEGIN
  IF char_length(btrim(p_name)) NOT BETWEEN 1 AND 20 THEN RAISE EXCEPTION 'INVALID_NAME'; END IF;
  IF p_max_players NOT BETWEEN 2 AND 4 THEN RAISE EXCEPTION 'INVALID_PLAYER_COUNT'; END IF;
  IF char_length(p_token_hash) != 64 THEN RAISE EXCEPTION 'INVALID_SESSION'; END IF;
  LOOP
    SELECT string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::integer, 1), '')
      INTO v_code FROM generate_series(1, 6);
    INSERT INTO public.ipl_rooms (code, max_players) VALUES (v_code, p_max_players)
      ON CONFLICT DO NOTHING RETURNING id INTO v_room_id;
    EXIT WHEN v_room_id IS NOT NULL;
  END LOOP;
  INSERT INTO public.ipl_room_players (room_id, name, slot, token_hash)
    VALUES (v_room_id, btrim(p_name), 0, p_token_hash);
  RETURN QUERY SELECT v_code, 0;
END;
$$;

CREATE FUNCTION public.join_ipl_room(p_code TEXT, p_name TEXT, p_token_hash TEXT)
RETURNS TABLE (room_code TEXT, player_slot INTEGER)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_room public.ipl_rooms%ROWTYPE;
  v_slot INTEGER;
BEGIN
  IF char_length(btrim(p_name)) NOT BETWEEN 1 AND 20 THEN RAISE EXCEPTION 'INVALID_NAME'; END IF;
  IF char_length(p_token_hash) != 64 THEN RAISE EXCEPTION 'INVALID_SESSION'; END IF;
  SELECT * INTO v_room FROM public.ipl_rooms WHERE code = upper(btrim(p_code)) FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ROOM_NOT_FOUND'; END IF;
  IF v_room.status != 'waiting' THEN RAISE EXCEPTION 'DRAFT_ALREADY_STARTED'; END IF;
  IF EXISTS (SELECT 1 FROM public.ipl_room_players WHERE room_id = v_room.id AND lower(name) = lower(btrim(p_name))) THEN
    RAISE EXCEPTION 'NAME_ALREADY_USED';
  END IF;
  SELECT count(*)::integer INTO v_slot FROM public.ipl_room_players WHERE room_id = v_room.id;
  IF v_slot >= v_room.max_players THEN RAISE EXCEPTION 'ROOM_FULL'; END IF;
  INSERT INTO public.ipl_room_players (room_id, name, slot, token_hash)
    VALUES (v_room.id, btrim(p_name), v_slot, p_token_hash);
  RETURN QUERY SELECT v_room.code, v_slot;
END;
$$;

CREATE FUNCTION public.start_ipl_room(p_code TEXT, p_token_hash TEXT)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_room public.ipl_rooms%ROWTYPE;
  v_slot INTEGER;
  v_count INTEGER;
BEGIN
  SELECT * INTO v_room FROM public.ipl_rooms WHERE code = upper(btrim(p_code)) FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ROOM_NOT_FOUND'; END IF;
  SELECT slot INTO v_slot FROM public.ipl_room_players WHERE room_id = v_room.id AND token_hash = p_token_hash;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_A_PLAYER'; END IF;
  IF v_slot != 0 THEN RAISE EXCEPTION 'ONLY_HOST_CAN_START'; END IF;
  IF v_room.status != 'waiting' THEN RAISE EXCEPTION 'DRAFT_ALREADY_STARTED'; END IF;
  SELECT count(*)::integer INTO v_count FROM public.ipl_room_players WHERE room_id = v_room.id;
  IF v_count != v_room.max_players THEN RAISE EXCEPTION 'WAITING_FOR_PLAYERS'; END IF;
  UPDATE public.ipl_rooms SET status = 'drafting' WHERE id = v_room.id;
END;
$$;

CREATE FUNCTION public.spin_ipl_room(p_code TEXT, p_token_hash TEXT)
RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_room public.ipl_rooms%ROWTYPE;
  v_slot INTEGER;
  v_franchise TEXT;
BEGIN
  SELECT * INTO v_room FROM public.ipl_rooms WHERE code = upper(btrim(p_code)) FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ROOM_NOT_FOUND'; END IF;
  SELECT slot INTO v_slot FROM public.ipl_room_players WHERE room_id = v_room.id AND token_hash = p_token_hash;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_A_PLAYER'; END IF;
  IF v_room.status != 'drafting' THEN RAISE EXCEPTION 'DRAFT_NOT_ACTIVE'; END IF;
  IF v_room.turn != v_slot THEN RAISE EXCEPTION 'NOT_YOUR_TURN'; END IF;
  IF v_room.spun_franchise IS NOT NULL THEN RAISE EXCEPTION 'PLAYER_SELECTION_REQUIRED'; END IF;
  SELECT f.code INTO v_franchise
    FROM (SELECT unnest(ARRAY['CSK','MI','RCB','KKR','RR','SRH','DD','KXIP']) AS code) f
    WHERE EXISTS (
      SELECT 1 FROM public.ipl2015_squad_players s
      WHERE s.franchise_code = f.code AND NOT EXISTS (
        SELECT 1 FROM public.ipl_room_picks k WHERE k.room_id = v_room.id AND k.player_id = s.id
      )
    )
    ORDER BY random() LIMIT 1;
  IF v_franchise IS NULL THEN RAISE EXCEPTION 'NO_PLAYERS_AVAILABLE'; END IF;
  UPDATE public.ipl_rooms SET spun_franchise = v_franchise, spin_count = spin_count + 1 WHERE id = v_room.id;
  RETURN v_franchise;
END;
$$;

CREATE FUNCTION public.pick_ipl_room_player(p_code TEXT, p_token_hash TEXT, p_player_id TEXT)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_room public.ipl_rooms%ROWTYPE;
  v_slot INTEGER;
  v_pick_number INTEGER;
  v_total INTEGER;
  v_player public.ipl2015_squad_players%ROWTYPE;
BEGIN
  SELECT * INTO v_room FROM public.ipl_rooms WHERE code = upper(btrim(p_code)) FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ROOM_NOT_FOUND'; END IF;
  SELECT slot INTO v_slot FROM public.ipl_room_players WHERE room_id = v_room.id AND token_hash = p_token_hash;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_A_PLAYER'; END IF;
  IF v_room.status != 'drafting' THEN RAISE EXCEPTION 'DRAFT_NOT_ACTIVE'; END IF;
  IF v_room.turn != v_slot THEN RAISE EXCEPTION 'NOT_YOUR_TURN'; END IF;
  IF v_room.spun_franchise IS NULL THEN RAISE EXCEPTION 'SPIN_REQUIRED'; END IF;
  SELECT * INTO v_player FROM public.ipl2015_squad_players
    WHERE id = p_player_id AND franchise_code = v_room.spun_franchise;
  IF NOT FOUND THEN RAISE EXCEPTION 'PLAYER_NOT_IN_SPUN_FRANCHISE'; END IF;
  IF EXISTS (SELECT 1 FROM public.ipl_room_picks WHERE room_id = v_room.id AND player_id = p_player_id) THEN
    RAISE EXCEPTION 'PLAYER_ALREADY_DRAFTED';
  END IF;
  SELECT count(*)::integer INTO v_pick_number FROM public.ipl_room_picks
    WHERE room_id = v_room.id AND player_slot = v_slot;
  IF v_pick_number >= 11 THEN RAISE EXCEPTION 'SQUAD_COMPLETE'; END IF;
  INSERT INTO public.ipl_room_picks
    (room_id, player_slot, pick_number, player_id, player_name, role, franchise_code, overseas, captain)
    VALUES (v_room.id, v_slot, v_pick_number, v_player.id, v_player.name, v_player.role,
      v_player.franchise_code, v_player.overseas, v_player.captain);
  SELECT count(*)::integer INTO v_total FROM public.ipl_room_picks WHERE room_id = v_room.id;
  UPDATE public.ipl_rooms SET
    turn = (turn + 1) % max_players,
    spun_franchise = NULL,
    status = CASE WHEN v_total = max_players * 11 THEN 'complete' ELSE 'drafting' END
    WHERE id = v_room.id;
END;
$$;

CREATE FUNCTION public.get_ipl_room(p_code TEXT, p_token_hash TEXT)
RETURNS JSONB LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_room public.ipl_rooms%ROWTYPE;
  v_slot INTEGER;
BEGIN
  SELECT * INTO v_room FROM public.ipl_rooms WHERE code = upper(btrim(p_code));
  IF NOT FOUND THEN RAISE EXCEPTION 'ROOM_NOT_FOUND'; END IF;
  SELECT slot INTO v_slot FROM public.ipl_room_players WHERE room_id = v_room.id AND token_hash = p_token_hash;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_A_PLAYER'; END IF;
  RETURN jsonb_build_object(
    'code', v_room.code,
    'status', v_room.status,
    'maxPlayers', v_room.max_players,
    'mySlot', v_slot,
    'turn', v_room.turn,
    'spunFranchise', v_room.spun_franchise,
    'spinCount', v_room.spin_count,
    'teams', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
        'name', p.name,
        'picks', (
          SELECT coalesce(jsonb_agg(jsonb_build_object(
            'playerId', k.player_id,
            'playerName', k.player_name,
            'role', k.role,
            'franchiseCode', k.franchise_code,
            'overseas', k.overseas,
            'captain', k.captain
          ) ORDER BY k.pick_number), '[]'::jsonb)
          FROM public.ipl_room_picks k WHERE k.room_id = v_room.id AND k.player_slot = p.slot
        )
      ) ORDER BY p.slot), '[]'::jsonb)
      FROM public.ipl_room_players p WHERE p.room_id = v_room.id
    )
  );
END;
$$;

REVOKE ALL ON FUNCTION public.create_ipl_room(TEXT, INTEGER, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.join_ipl_room(TEXT, TEXT, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.start_ipl_room(TEXT, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.spin_ipl_room(TEXT, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.pick_ipl_room_player(TEXT, TEXT, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_ipl_room(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_ipl_room(TEXT, INTEGER, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.join_ipl_room(TEXT, TEXT, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.start_ipl_room(TEXT, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.spin_ipl_room(TEXT, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.pick_ipl_room_player(TEXT, TEXT, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_ipl_room(TEXT, TEXT) TO anon, authenticated, service_role;