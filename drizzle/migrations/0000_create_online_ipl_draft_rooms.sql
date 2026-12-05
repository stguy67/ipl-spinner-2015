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

INSERT INTO public.ipl2015_squad_players (id, name, role, franchise_code) VALUES
('csk-suresh-raina','Suresh Raina','Batsman','CSK'),('csk-mithun-manhas','Mithun Manhas','Batsman','CSK'),('csk-faf-du-plessis','Faf du Plessis','Batsman','CSK'),('csk-brendon-mccullum','Brendon McCullum','Wicket-keeper','CSK'),('csk-michael-hussey','Michael Hussey','Batsman','CSK'),('csk-baba-aparajith','Baba Aparajith','All-rounder','CSK'),('csk-ravindra-jadeja','Ravindra Jadeja','All-rounder','CSK'),('csk-dwayne-bravo','Dwayne Bravo','All-rounder','CSK'),('csk-dwayne-smith','Dwayne Smith','All-rounder','CSK'),('csk-irfan-pathan','Irfan Pathan','All-rounder','CSK'),('csk-andrew-tye','Andrew Tye','Bowler','CSK'),('csk-eklavya-dwivedi','Eklavya Dwivedi','Wicket-keeper','CSK'),('csk-ms-dhoni','MS Dhoni','Wicket-keeper','CSK'),('csk-ankush-bains','Ankush Bains','Wicket-keeper','CSK'),('csk-pawan-negi','Pawan Negi','All-rounder','CSK'),('csk-ishwar-pandey','Ishwar Pandey','Bowler','CSK'),('csk-mohit-sharma','Mohit Sharma','Bowler','CSK'),('csk-pratyush-singh','Pratyush Singh','Batsman','CSK'),('csk-matt-henry','Matt Henry','Bowler','CSK'),('csk-ronit-more','Ronit More','Bowler','CSK'),('csk-rahul-sharma','Rahul Sharma','Bowler','CSK'),('csk-ashish-nehra','Ashish Nehra','Bowler','CSK'),('csk-samuel-badree','Samuel Badree','Bowler','CSK'),('csk-kyle-abbott','Kyle Abbott','Bowler','CSK'),('csk-ravichandran-ashwin','Ravichandran Ashwin','Bowler','CSK'),
('mi-aaron-finch','Aaron Finch','Batsman','MI'),('mi-siddhesh-lad','Siddhesh Lad','Batsman','MI'),('mi-ambati-rayudu','Ambati Rayudu','Batsman','MI'),('mi-unmukt-chand','Unmukt Chand','Batsman','MI'),('mi-rohit-sharma','Rohit Sharma','Batsman','MI'),('mi-lendl-simmons','Lendl Simmons','Batsman','MI'),('mi-aiden-blizzard','Aiden Blizzard','Batsman','MI'),('mi-colin-munro','Colin Munro','Batsman','MI'),('mi-alex-hales','Alex Hales','Batsman','MI'),('mi-nitish-rana','Nitish Rana','Batsman','MI'),('mi-shreyas-gopal','Shreyas Gopal','Bowler','MI'),('mi-kieron-pollard','Kieron Pollard','All-rounder','MI'),('mi-corey-anderson','Corey Anderson','All-rounder','MI'),('mi-hardik-pandya','Hardik Pandya','All-rounder','MI'),('mi-aditya-tare','Aditya Tare','Wicket-keeper','MI'),('mi-parthiv-patel','Parthiv Patel','Wicket-keeper','MI'),('mi-harbhajan-singh','Harbhajan Singh','Bowler','MI'),('mi-josh-hazlewood','Josh Hazlewood','Bowler','MI'),('mi-jasprit-bumrah','Jasprit Bumrah','Bowler','MI'),('mi-jagadeesha-suchith','Jagadeesha Suchith','Bowler','MI'),('mi-vinay-kumar','Vinay Kumar','Bowler','MI'),('mi-pragyan-ojha','Pragyan Ojha','Bowler','MI'),('mi-pawan-suyal','Pawan Suyal','Bowler','MI'),('mi-mitchell-mcclenaghan','Mitchell McClenaghan','Bowler','MI'),('mi-marchant-de-lange','Marchant de Lange','Bowler','MI'),('mi-lasith-malinga','Lasith Malinga','Bowler','MI'),('mi-abhimanyu-mithun','Abhimanyu Mithun','Bowler','MI'),('mi-akshay-wakhare','Akshay Wakhare','Bowler','MI'),('mi-ben-hilfenhaus','Ben Hilfenhaus','Bowler','MI'),
('rcb-mandeep-singh','Mandeep Singh','Batsman','RCB'),('rcb-rilee-rossouw','Rilee Rossouw','Batsman','RCB'),('rcb-virat-kohli','Virat Kohli','Batsman','RCB'),('rcb-subramaniam-badrinath','Subramaniam Badrinath','Batsman','RCB'),('rcb-nic-maddinson','Nic Maddinson','Batsman','RCB'),('rcb-sarfaraz-khan','Sarfaraz Khan','Batsman','RCB'),('rcb-chris-gayle','Chris Gayle','Batsman','RCB'),('rcb-vijay-zol','Vijay Zol','Batsman','RCB'),('rcb-shishir-bhavane','Shishir Bhavane','Batsman','RCB'),('rcb-darren-sammy','Darren Sammy','All-rounder','RCB'),('rcb-david-wiese','David Wiese','All-rounder','RCB'),('rcb-jalaj-saxena','Jalaj Saxena','All-rounder','RCB'),('rcb-yogesh-takawale','Yogesh Takawale','Wicket-keeper','RCB'),('rcb-ab-de-villiers','AB de Villiers','Wicket-keeper','RCB'),('rcb-dinesh-karthik','Dinesh Karthik','Wicket-keeper','RCB'),('rcb-manvinder-bisla','Manvinder Bisla','Wicket-keeper','RCB'),('rcb-ashok-dinda','Ashok Dinda','Bowler','RCB'),('rcb-yuzvendra-chahal','Yuzvendra Chahal','Bowler','RCB'),('rcb-sreenath-aravind','Sreenath Aravind','Bowler','RCB'),('rcb-harshal-patel','Harshal Patel','Bowler','RCB'),('rcb-iqbal-abdulla','Iqbal Abdulla','Bowler','RCB'),('rcb-abu-nechim','Abu Nechim','Bowler','RCB'),('rcb-varun-aaron','Varun Aaron','Bowler','RCB'),('rcb-mitchell-starc','Mitchell Starc','Bowler','RCB'),('rcb-sean-abbott','Sean Abbott','Bowler','RCB'),('rcb-sandeep-warrier','Sandeep Warrier','Bowler','RCB'),('rcb-adam-milne','Adam Milne','Bowler','RCB'),
('kkr-gautam-gambhir','Gautam Gambhir','Batsman','KKR'),('kkr-manish-pandey','Manish Pandey','Batsman','KKR'),('kkr-suryakumar-yadav','Suryakumar Yadav','Batsman','KKR'),('kkr-vaibhav-rawal','Vaibhav Rawal','Batsman','KKR'),('kkr-chris-lynn','Chris Lynn','Batsman','KKR'),('kkr-robin-uthappa','Robin Uthappa','Wicket-keeper','KKR'),('kkr-sheldon-jackson','Sheldon Jackson','Wicket-keeper','KKR'),('kkr-yusuf-pathan','Yusuf Pathan','All-rounder','KKR'),('kkr-andre-russell','Andre Russell','All-rounder','KKR'),('kkr-shakib-al-hasan','Shakib Al Hasan','All-rounder','KKR'),('kkr-ryan-ten-doeschate','Ryan ten Doeschate','All-rounder','KKR'),('kkr-azhar-mahmood','Azhar Mahmood','All-rounder','KKR'),('kkr-johan-botha','Johan Botha','All-rounder','KKR'),('kkr-sumit-narwal','Sumit Narwal','All-rounder','KKR'),('kkr-aditya-garhwal','Aditya Garhwal','All-rounder','KKR'),('kkr-james-neesham','James Neesham','All-rounder','KKR'),('kkr-sunil-narine','Sunil Narine','Bowler','KKR'),('kkr-piyush-chawla','Piyush Chawla','Bowler','KKR'),('kkr-brad-hogg','Brad Hogg','Bowler','KKR'),('kkr-morne-morkel','Morne Morkel','Bowler','KKR'),('kkr-pat-cummins','Pat Cummins','Bowler','KKR'),('kkr-umesh-yadav','Umesh Yadav','Bowler','KKR'),('kkr-kuldeep-yadav','Kuldeep Yadav','Bowler','KKR'),('kkr-kc-cariappa','KC Cariappa','Bowler','KKR'),('kkr-veer-pratap-singh','Veer Pratap Singh','Bowler','KKR'),
('rr-ajinkya-rahane','Ajinkya Rahane','Batsman','RR'),('rr-karun-nair','Karun Nair','Batsman','RR'),('rr-steven-smith','Steven Smith','Batsman','RR'),('rr-sanju-samson','Sanju Samson','Wicket-keeper','RR'),('rr-dishant-yagnik','Dishant Yagnik','Wicket-keeper','RR'),('rr-shane-watson','Shane Watson','All-rounder','RR'),('rr-abhishek-nayar','Abhishek Nayar','All-rounder','RR'),('rr-ben-cutting','Ben Cutting','All-rounder','RR'),('rr-deepak-hooda','Deepak Hooda','All-rounder','RR'),('rr-james-faulkner','James Faulkner','All-rounder','RR'),('rr-rahul-tewatia','Rahul Tewatia','All-rounder','RR'),('rr-rajat-bhatia','Rajat Bhatia','All-rounder','RR'),('rr-stuart-binny','Stuart Binny','All-rounder','RR'),('rr-chris-morris','Chris Morris','All-rounder','RR'),('rr-dinesh-salunkhe','Dinesh Salunkhe','All-rounder','RR'),('rr-pardeep-sahu','Pardeep Sahu','All-rounder','RR'),('rr-sagar-trivedi','Sagar Trivedi','All-rounder','RR'),('rr-ankit-sharma','Ankit Sharma','Bowler','RR'),('rr-dhawal-kulkarni','Dhawal Kulkarni','Bowler','RR'),('rr-pravin-tambe','Pravin Tambe','Bowler','RR'),('rr-vikramjeet-malik','Vikramjeet Malik','Bowler','RR'),('rr-tim-southee','Tim Southee','Bowler','RR'),('rr-rusty-theron','Rusty Theron','Bowler','RR'),('rr-barinder-sran','Barinder Sran','Bowler','RR'),('rr-kane-richardson','Kane Richardson','Bowler','RR'),
('srh-ricky-bhui','Ricky Bhui','Batsman','SRH'),('srh-shikhar-dhawan','Shikhar Dhawan','Batsman','SRH'),('srh-eoin-morgan','Eoin Morgan','Batsman','SRH'),('srh-kevin-pietersen','Kevin Pietersen','Batsman','SRH'),('srh-hanuma-vihari','Hanuma Vihari','Batsman','SRH'),('srh-david-warner','David Warner','Batsman','SRH'),('srh-kane-williamson','Kane Williamson','Batsman','SRH'),('srh-ravi-bopara','Ravi Bopara','All-rounder','SRH'),('srh-moisés-henriques','Moisés Henriques','All-rounder','SRH'),('srh-parvez-rasool','Parvez Rasool','All-rounder','SRH'),('srh-ashish-reddy','Ashish Reddy','All-rounder','SRH'),('srh-bipul-sharma','Bipul Sharma','All-rounder','SRH'),('srh-laxmi-ratan-shukla','Laxmi Ratan Shukla','All-rounder','SRH'),('srh-naman-ojha','Naman Ojha','Wicket-keeper','SRH'),('srh-kl-rahul','KL Rahul','Wicket-keeper','SRH'),('srh-trent-boult','Trent Boult','Bowler','SRH'),('srh-siddarth-kaul','Siddarth Kaul','Bowler','SRH'),('srh-bhuvneshwar-kumar','Bhuvneshwar Kumar','Bowler','SRH'),('srh-praveen-kumar','Praveen Kumar','Bowler','SRH'),('srh-chama-milind','Chama Milind','Bowler','SRH'),('srh-padmanabhan-prasanth','Padmanabhan Prasanth','Bowler','SRH'),('srh-ishant-sharma','Ishant Sharma','Bowler','SRH'),('srh-karn-sharma','Karn Sharma','Bowler','SRH'),('srh-dale-steyn','Dale Steyn','Bowler','SRH'),
('dd-mayank-agarwal','Mayank Agarwal','Batsman','DD'),('dd-shreyas-iyer','Shreyas Iyer','Batsman','DD'),('dd-manoj-tiwary','Manoj Tiwary','Batsman','DD'),('dd-saurabh-tiwary','Saurabh Tiwary','Batsman','DD'),('dd-travis-head','Travis Head','Batsman','DD'),('dd-quinton-de-kock','Quinton de Kock','Wicket-keeper','DD'),('dd-kedar-jadhav','Kedar Jadhav','Wicket-keeper','DD'),('dd-chidhambaram-gautam','Chidhambaram Gautam','Wicket-keeper','DD'),('dd-srikar-bharat','Srikar Bharat','Wicket-keeper','DD'),('dd-jp-duminy','JP Duminy','All-rounder','DD'),('dd-angelo-mathews','Angelo Mathews','All-rounder','DD'),('dd-yuvraj-singh','Yuvraj Singh','All-rounder','DD'),('dd-albie-morkel','Albie Morkel','All-rounder','DD'),('dd-marcus-stoinis','Marcus Stoinis','All-rounder','DD'),('dd-nathan-coulter-nile','Nathan Coulter-Nile','Bowler','DD'),('dd-mohammed-shami','Mohammed Shami','Bowler','DD'),('dd-imran-tahir','Imran Tahir','Bowler','DD'),('dd-shahbaz-nadeem','Shahbaz Nadeem','Bowler','DD'),('dd-jayant-yadav','Jayant Yadav','Bowler','DD'),('dd-amit-mishra','Amit Mishra','Bowler','DD'),('dd-gurinder-sandhu','Gurinder Sandhu','Bowler','DD'),('dd-jaydev-unadkat','Jaydev Unadkat','Bowler','DD'),('dd-domnic-muthuswami','Domnic Muthuswami','Bowler','DD'),('dd-zaheer-khan','Zaheer Khan','Bowler','DD'),('dd-kk-jiyas','KK Jiyas','Bowler','DD'),
('kxip-george-bailey','George Bailey','Batsman','KXIP'),('kxip-murali-vijay','Murali Vijay','Batsman','KXIP'),('kxip-david-miller','David Miller','Batsman','KXIP'),('kxip-gurkeerat-singh-mann','Gurkeerat Singh Mann','Batsman','KXIP'),('kxip-manan-vohra','Manan Vohra','Batsman','KXIP'),('kxip-shaun-marsh','Shaun Marsh','Batsman','KXIP'),('kxip-virender-sehwag','Virender Sehwag','Batsman','KXIP'),('kxip-wriddhiman-saha','Wriddhiman Saha','Wicket-keeper','KXIP'),('kxip-nikhil-naik','Nikhil Naik','Wicket-keeper','KXIP'),('kxip-axar-patel','Axar Patel','All-rounder','KXIP'),('kxip-glenn-maxwell','Glenn Maxwell','All-rounder','KXIP'),('kxip-shivam-sharma','Shivam Sharma','Bowler','KXIP'),('kxip-rishi-dhawan','Rishi Dhawan','All-rounder','KXIP'),('kxip-thisara-perera','Thisara Perera','All-rounder','KXIP'),('kxip-anureet-singh','Anureet Singh','Bowler','KXIP'),('kxip-beuran-hendricks','Beuran Hendricks','Bowler','KXIP'),('kxip-mitchell-johnson','Mitchell Johnson','Bowler','KXIP'),('kxip-karanveer-singh','Karanveer Singh','Bowler','KXIP'),('kxip-parvinder-awana','Parvinder Awana','Bowler','KXIP'),('kxip-sandeep-sharma','Sandeep Sharma','Bowler','KXIP'),('kxip-shardul-thakur','Shardul Thakur','Bowler','KXIP'),('kxip-yogesh-golwalkar','Yogesh Golwalkar','Bowler','KXIP');

UPDATE public.ipl2015_squad_players SET overseas = true WHERE id IN (
'csk-faf-du-plessis','csk-brendon-mccullum','csk-michael-hussey','csk-dwayne-bravo','csk-dwayne-smith','csk-andrew-tye','csk-matt-henry','csk-samuel-badree','csk-kyle-abbott',
'mi-aaron-finch','mi-lendl-simmons','mi-aiden-blizzard','mi-colin-munro','mi-alex-hales','mi-kieron-pollard','mi-corey-anderson','mi-josh-hazlewood','mi-mitchell-mcclenaghan','mi-marchant-de-lange','mi-lasith-malinga','mi-ben-hilfenhaus',
'rcb-rilee-rossouw','rcb-nic-maddinson','rcb-chris-gayle','rcb-darren-sammy','rcb-david-wiese','rcb-ab-de-villiers','rcb-mitchell-starc','rcb-sean-abbott','rcb-adam-milne',
'kkr-chris-lynn','kkr-andre-russell','kkr-shakib-al-hasan','kkr-ryan-ten-doeschate','kkr-azhar-mahmood','kkr-johan-botha','kkr-james-neesham','kkr-sunil-narine','kkr-brad-hogg','kkr-morne-morkel','kkr-pat-cummins',
'rr-steven-smith','rr-shane-watson','rr-ben-cutting','rr-james-faulkner','rr-chris-morris','rr-tim-southee','rr-rusty-theron','rr-kane-richardson',
'srh-eoin-morgan','srh-kevin-pietersen','srh-david-warner','srh-kane-williamson','srh-ravi-bopara','srh-moisés-henriques','srh-trent-boult','srh-dale-steyn',
'dd-travis-head','dd-quinton-de-kock','dd-jp-duminy','dd-angelo-mathews','dd-albie-morkel','dd-marcus-stoinis','dd-nathan-coulter-nile','dd-imran-tahir','dd-gurinder-sandhu',
'kxip-george-bailey','kxip-david-miller','kxip-shaun-marsh','kxip-glenn-maxwell','kxip-thisara-perera','kxip-beuran-hendricks','kxip-mitchell-johnson');

UPDATE public.ipl2015_squad_players SET captain = true WHERE id IN (
'csk-ms-dhoni','mi-rohit-sharma','rcb-virat-kohli','kkr-gautam-gambhir','rr-steven-smith','rr-shane-watson','srh-david-warner','dd-jp-duminy','kxip-george-bailey','kxip-virender-sehwag');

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
CREATE INDEX ipl_room_picks_player_id_idx ON public.ipl_room_picks (player_id);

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