// More personality for the crew: extra lines, conversations and decisions, plus
// how each person reacts to a ridiculous accident. Merged into PERSONAS by
// persona.js. Everyone gets clever, heroic, unlucky and funny moments: nobody is
// only ever the joke, and nobody is always right.
import { O } from './kit.js';

const N = (t, ...need) => ({ t, need });
const P = (id, ctx, lines, opt = {}) => ({ id, ctx, lines, ...opt });
const X = (id, sits, l, d, o, opt = {}) => ({ id, sits, l, d, o, tag: 'char', ...opt });

export const EXTRA = {
  leyla: {
    sigChance: { cast: 0.25, party: 0.05 },
    lines: {
      sig: ['"Bravo, put that down. I do not even know what that is. Put it down."', '"I am the leader. Which means when this goes wrong, it is apparently my fault."', '"Everyone calm. Bravo, especially you. ESPECIALLY you."', '"Does anyone have a sensible suggestion? Not you, Toddy."'],
      returned: ['"No. Absolutely not. You do NOT get to come back, {d}."', '"I kept you alive for HOURS, {d}. And this is the thanks I get?"'],
      calm: ['"Does anyone have a sensible suggestion? Anyone? At all?"', '"I just want it noted that I said this was a bad idea. Earlier. Quietly. To myself."'],
      tense: ['"Okay, new rule: nobody does anything heroic without asking me first."'],
      mishap: ['"{v}. Of ALL the moments. Get up. GET UP."', '"I turn my back for ONE second."', '"Chat is never letting this go, {v}. Never."'],
      mishapdeath: ['"No. No, no, no. Not like that. Not {v}."'],
    },
    convos: [
      P('ley_sensible', 'calm', [['me', '"Okay. Does anyone have a sensible suggestion?"'], ['-', 'Silence. A long silence.'], ['me', '"We\'re actually going to die, aren\'t we?"'], ['b', '"I had one, but it involved a trampoline."']]),
      P('ley_alive', 'calm', [['me', '"Quick reminder that my one job is keeping you lot alive."'], ['b', '"And how is that going?"'], ['me', '"Ask me after the next five minutes."']]),
      P('ley_wrong', 'tense', [['me', '"LEFT! Everyone go LEFT!"'], ['-', 'Everyone goes left. Leyla goes right.'], ['me', '"...My other left. Come back."']]),
      P('ley_bravodoor', 'calm', [['bravo', '"Don\'t worry. I\'ve locked the door."'], ['me', '"Bravo. We\'re outside."'], ['bravo', '"Then nothing can get in."'], ['me', '"WE can\'t get in!"']], { w: 2 }),
    ],
    options: [
      X('ley_vote', ['blocker', 'hazard', 'search'], `Leyla calls a quick team vote`, `Democracy. In a zombie apocalypse. Takes a minute.`, [
        O(0.45, 'good', [`Leyla: "Hands up for plan A."\nNobody moves.\nLeyla: "Plan B?"\nEveryone points at a gap nobody else had noticed. It is a brilliant plan. It works.\nLeyla: "See? Teamwork."`], [['time', -1], ['funny']]),
        O(0.35, 'neutral', [`The vote is a tie. Then a recount. Then an argument about the recount.\nLeyla: "I am overruling everyone. We go round."`], [['time', -2], ['funny']]),
        O(0.2, 'danger', [`The vote gets loud. VERY loud. Something hears the democracy and comes for {r}.`], [['em', 'r']]),
      ]),
    ],
  },

  bravo: {
    sigChance: { cast: 0.35, party: 0.07 },
    lines: {
      sig: ['"Leyla, if we survive this, I want a pay rise. I do not get paid. I want one anyway."', '"I have a plan. It is a terrible plan. That is how you know it is mine."', '"Do not worry, Leyla. I am a professional. Of what, I am not sure."', '"I have locked the door. Which door? That is between me and the door."', '"If anyone needs me, I will be guarding the cucumber."'],
      returned: ['"{d}! Old friend! Shall we negotiate?" ...No. No negotiating with {d}.', '"{d}, I would like to negotiate your retirement. Immediately."'],
      calm: ['"I am a professional zombie negotiator. I have a business card. It is a leaf."', '"I have locked the door. Which door? All of them. Probably."'],
      tense: ['"Leave this to me! I have a terrible plan!"'],
      mishap: ['"In my defence, that was not me. For once."', '"{v}, even I would not have tried that. And I try EVERYTHING."', '"Shall I kiss it better, {v}? No? Fine."'],
      mishapdeath: ['"...I would swap places with {v}. I mean it."'],
    },
    convos: [
      P('bra_sybau1', 'calm', [['me', '"What if zombies are just people who really need a hug?"'], ['hiwi', '"Bravo. SYBAU."'], ['me', '"You SYBAU."'], ['hiwi', '"I will tape your mouth shut. I am a medic. I have the tape."']], { need: ['hiwi'], w: 2 }),
      P('bra_sybau2', 'calm', [['me', '"Fun fact: I have never once lost an argument."'], ['hiwi', '"SYBAU, Bravo."'], ['me', '"See? You can\'t even argue back. Undefeated."']], { need: ['hiwi'], w: 2 }),
      P('bra_sybau3', 'tense', [['me', '"Should I poke it? To see if it is friendly?"'], ['hiwi', '"SYBAU."'], ['me', '"I was ASKING."'], ['hiwi', '"And I was ANSWERING."'], ['-', 'They glare at each other like siblings in the back seat of a car.']], { need: ['hiwi'] }),
      P('bra_sybau4', 'calm', [['hiwi', '"Bravo, why are your pockets rattling?"'], ['me', '"Snacks. Tools. Secrets."'], ['hiwi', '"Give me one snack."'], ['me', '"SYBAU."'], ['hiwi', '"You can\'t SYBAU me, I SYBAU you!"']], { need: ['hiwi'] }),
      P('bra_sybau5', 'calm', [['me', '"I have decided I am the team captain now."'], ['hiwi', '"Nobody voted for that."'], ['me', '"I voted for it."'], ['hiwi', '"SYBAU."'], ['b', '"Are you two going to do this all day?"'], ['hiwi', '"Yes."'], ['me', '"Yes."']], { need: ['hiwi'] }),
      P('bra_ley_tease1', 'calm', [['me', '"Leyla, as your most trusted advisor..."'], ['leyla', '"You are not my most trusted advisor."'], ['me', '"...as your most handsome advisor, then."'], ['leyla', '"Bravo, you are wearing a bow tie in an apocalypse."'], ['me', '"A HANDSOME bow tie."']], { need: ['leyla'], w: 2 }),
      P('bra_ley_tease2', 'calm', [['leyla', '"Bravo, why are you walking behind me?"'], ['me', '"No reason. Just enjoying the view of the back of your head."'], ['leyla', '"That is weird."'], ['-', 'Bravo keeps walking right behind her anyway, watching every shadow. He would never admit why.']], { need: ['leyla'] }),
      P('bra_ley_tease3', 'tense', [['leyla', '"Bravo, if I don\'t make it out of here..."'], ['me', '"Then I get your snacks. Obviously."'], ['leyla', '"Bravo!"'], ['me', '(quietly) "...But you are making it out of here. I am making sure of it."']], { need: ['leyla'] }),
      P('bra_ley_tease4', 'calm', [['me', '"Leyla, rate my outfit. Out of ten."'], ['leyla', '"We are in a zombie apocalypse."'], ['me', '"So, a ten."'], ['leyla', '"A four."'], ['me', '"I will take a four. From you, a four is a ten."']], { need: ['leyla'] }),
      P('bra_ley_tease5', 'calm', [['b', '"Does anyone else notice Bravo always stands between Leyla and the door?"'], ['me', '"Coincidence."'], ['b', '"Every single time?"'], ['me', '"A very consistent coincidence."']], { need: ['leyla'] }),
      P('bra_negot', 'calm', [['me', '"Nobody panic. I am a trained zombie negotiator."'], ['b', '"Trained by who?"'], ['me', '"By myself. In a mirror."'], ['b', '"How many negotiations have you done?"'], ['me', '"Including this one? One."']], { w: 2 }),
      P('bra_smart', 'calm', [['b', '"How do we get through that fence?"'], ['me', '"We go round it."'], ['-', 'Everybody looks. There is a gap in the fence twenty metres away. Bravo was right. Bravo is never right.'], ['b', '"...I hate this."']], { cats: ['zombie', 'hazard', 'travel', 'exploration'] }),
      P('bra_outside', 'calm', [['me', '"Don\'t worry, I\'ve locked the door."'], ['b', '"Bravo. We\'re all outside."'], ['me', '"Exactly. Nothing is getting in."'], ['b', '"WE are not getting in!"'], ['me', '"...Ah."']]),
      P('bra_plan', 'tense', [['me', '"I have an outrageous idea."'], ['b', '"No."'], ['me', '"It involves the bin."'], ['b', '"Absolutely not."'], ['-', 'Ten seconds later, the bin plan has saved everyone. Nobody speaks about it.']]),
    ],
    options: [
      X('bra_protect', ['em'], `Bravo throws himself in front of Leyla`, `He jokes about her all day. This is not a joke.`, [
        O(0.55, 'good', [`For once, Bravo doesn't say anything funny. He just moves.\nHe slams into the {z} shoulder-first and knocks it flat, then stands over Leyla with his fists up.\nBravo: "Nobody touches her. NOBODY."\nLeyla stares at him. Bravo straightens his bow tie. "...What? I was in the area."`], [['hero'], ['mem', 'protect', 'v', 1]]),
        O(0.45, 'hurt', [`Bravo dives between Leyla and the {z} and takes the hit himself.\nLeyla: "BRAVO!"\nBravo (wincing): "Ow. Okay. Totally fine. Did it get you?"\nLeyla: "No."\nBravo: "Then totally worth it."`], [['hurt', 'v', 1], ['hero'], ['mem', 'protect', 'v', 1]]),
      ], { tPersona: 'leyla', w: 6 }),
      X('bra_negotiate', ['blocker', 'em'], `Let Bravo try to negotiate with it`, `"Professional zombie negotiator." His words.`, [
        O(0.35, 'good', [`Bravo straightens his bow tie and steps forward.\nBravo: "Good evening. I represent this group. Let us talk terms."\nThe {z} stops. Tilts its head. And, very slowly, wanders off.\nBravo: "Another successful negotiation."`, `Bravo: "My client would like you to leave. In return, nothing. Final offer."\nThe {z} stares at him for a long time... and leaves.\nBravo: "They never read the small print."`], [['funny'], ['mem', 'clutch', 'v', 1]]),
        O(0.35, 'neutral', [`Bravo opens negotiations. The {z} opens its mouth. Bravo closes negotiations.\nEveryone goes the long way round.\nBravo: "Talks have broken down. For now."`], [['time', -1], ['funny']]),
        O(0.3, 'hurt', [`Bravo offers a firm handshake. The {z} accepts the hand. And tries to keep it.\nBravo: "THIS IS NOT IN THE CONTRACT!"`], [['hurt', 'v', 1], ['mem', 'blunder', 'v', 0], ['funny']]),
      ], { notT: true }),
      X('bra_cucumber', ['blocker', 'em', 'hazard'], `Bravo uses his secret weapon (the cucumber)`, `He has been waiting for this moment.`, [
        O(0.45, 'neutral', [`Bravo draws the cucumber from his pocket like a sword.\nBravo: "Stand back. I am trained."\nHe swings. BONK. It bounces off the {z}'s head. Zero damage. Absolutely none.\nThe {z} looks at Bravo. Bravo looks at the cucumber. Everyone quietly goes the long way round.`, `BONK.\nThe cucumber bounces off the {z}'s head and spins away. The {z} has not noticed. At all.\nBravo retrieves the cucumber and dusts it off. "Round one goes to the zombie."`], [['time', -1], ['funny'], ['mem', 'cucumberused', 'v', 0]]),
        O(0.35, 'good', [`Bravo hurls the cucumber with incredible power.\nBONK.\nZero damage. But the {z} is SO confused by being hit with a salad vegetable that it just stands there, swaying, while everyone walks past.\nBravo (picking it up again): "Secret weapon. I said."`], [['funny'], ['mem', 'cucumberused', 'v', 1]]),
        O(0.2, 'danger', [`BONK.\nThe cucumber does no damage whatsoever. It does, however, make the {z} very, very annoyed. It comes for {r}.\nBravo: "In my defence, it has never let me down before." It has never been used before.`], [['em', 'r'], ['mem', 'cucumberused', 'v', 0]]),
      ], { req: { items: ['cucumber'] }, notT: true, w: 3 }),
      X('bra_shoe', ['blocker', 'em', 'hazard'], `Throw Bravo's shoe at it`, `He has very big shoes. He will not be happy.`, [
        O(0.45, 'good', [`{r} grabs one of Bravo's enormous shoes and launches it. It hits the {z} square in the face and it goes down like a sack of potatoes.\nBravo: "THOSE WERE ITALIAN."`], [['funny']]),
        O(0.35, 'neutral', [`The shoe sails right over the {z} and lands in a puddle. Bravo hops after it for five minutes.\nBravo: "Nobody. Throws. My. Shoes."`], [['time', -1], ['funny']]),
        O(0.2, 'danger', [`The shoe misses and bounces off a car. The alarm goes off. Something comes for {r}.\nBravo, in one sock: "This is why we can't have nice things."`], [['em', 'r']]),
      ], { notT: true }),
    ],
  },

  chris: {
    sigChance: { cast: 0.3, party: 0.06 },
    lines: {
      sig: ['"Give me ten minutes, some duct tape and a door, and I will build us a wall."', '"Everyone behind me. I have got this one. Probably."', '"Right. Practical solution: we barricade, we breathe, then we argue about it."', '"That door hinge is rusted. One good kick and it is coming off. I am just saying, in case."', '"If I had a toolbox, I could fix half of this. The other half, I would at least make worse in an interesting way."', '"Nobody touch anyone on my team. Not today."', '"I could build a ramp out of these pallets. It would be a bad ramp. But it would be OUR bad ramp."', '"Engineering tip: if it wobbles, do not stand on it. Bravo. BRAVO. Get off it."'],
      returned: ['"Statistically, the odds of {d} finding us again were tiny. Tiny!"', '"I need a moment. And then I need a spreadsheet of everyone who might come back."'],
      calm: ['"I have calculated our odds. I have also decided not to share them."', '"Technically, that should have worked. I stand by the maths."'],
      tense: ['"I\'ve calculated this exactly! ...Roughly! Ish!"'],
      mishap: ['"Statistically, {v}, that was incredibly unlikely. Well done."', '"I\'m putting that in the incident report. Under \'embarrassing\'."', '"{v}, there were about four hundred safer ways to do that."'],
      mishapdeath: ['"I ran every number. I never ran that one."'],
    },
    convos: [
      P('chr_defend', 'tense', [['b', '"There are too many of them!"'], ['me', '"Then everyone get behind me. Now."'], ['b', '"Chris, you can\'t fight them all!"'], ['me', '"I don\'t need to fight them all. I just need to fight the first one."']]),
      P('chr_build', 'calm', [['me', '"Right. Give me that door, that bin lid and three metres of tape."'], ['b', '"What are you making?"'], ['me', '"I don\'t know yet. That\'s the fun part."']]),
      P('chr_round', 'tense', [['me', '"I\'ve calculated that this structure should hold all of us."'], ['-', 'CRACK.'], ['me', '"...There may have been a rounding error."'], ['b', '"A ROUNDING ERROR?!"']], { w: 2, cats: ['hazard'] }),
      P('chr_wrong', 'calm', [['me', '"The safest route is obviously north."'], ['b', '"The sign says the exit is south."'], ['me', '"Signs can be wrong."'], ['b', '"It\'s a SIGN, Chris."']]),
      P('chr_overthink', 'tense', [['me', '"Okay, if it moves at roughly two metres a second, and we\'re eight metres away..."'], ['b', '"CHRIS."'], ['me', '"...that gives us about four seconds."'], ['b', '"YOU USED THEM ALL!"']]),
      P('chr_right', 'calm', [['me', '"Don\'t lean on that railing."'], ['b', '"Why not?"'], ['-', 'The railing falls off by itself and clatters down four floors.'], ['me', '"That\'s why not."']], { env: ['city', 'ship'] }),
    ],
    options: [
      X('chr_barricade', ['blocker', 'em'], `Chris builds a barricade on the spot`, `Furniture, tape and pure engineering.`, [
        O(0.55, 'good', [`Chris drags a table, two chairs and a filing cabinet into place in about thirty seconds, tapes the lot together and stands behind it with his arms folded.\nChris: "Engineering."\nIt holds. Nothing gets through.`], [['hero'], ['mem', 'clutch', 'v', 1]]),
        O(0.25, 'neutral', [`The barricade is brilliant. It also blocks the way everyone needed to go. Chris has to take half of it apart again.\nChris: "Okay. Version two."`], [['time', -2], ['funny']]),
        O(0.2, 'hurt', [`Chris builds it fast. Slightly too fast. A chair falls off the top and lands on his head.\nChris: "Structural... issue."`], [['hurt', 'v', 1], ['funny']]),
      ]),
      X('chr_shield', ['em'], `Chris steps in to defend {t}`, `"Not on my team. Not today."`, [
        O(0.55, 'good', [`Chris steps straight in front of {t}, shoves the {z} back with a bin lid and holds it there.\nChris: "Not. Today."\n{t} gets clear.`], [['hero'], ['mem', 'protect', 'v', 1]]),
        O(0.45, 'hurt', [`Chris gets between them just in time and takes the hit on his arm instead of {t}.\nChris: "Fine. I'm fine. Practical decision. Arms grow back." (They don't.)`], [['hurt', 'v', 1], ['hero']]),
      ], { notT: true }),
      X('chr_bridge', ['hazard', 'blocker'], `Chris builds a bridge out of whatever is lying around`, `Wardrobe doors, a shopping trolley and a lot of faith.`, [
        O(0.45, 'good', [`Chris builds it in four minutes flat. It looks awful. It is solid.\nChris: "Engineering is ninety percent confidence."\nEveryone crosses safely.`], [['hero'], ['mem', 'clutch', 'v', 1], ['funny']]),
        O(0.3, 'hurt', [`Chris: "It should hold the weight of a small car."\nIt does not hold the weight of a small {r}.\nChris: "There may have been a rounding error."`], [['hurt', 'r', 1], ['mem', 'blunder', 'v', 0], ['funny']]),
        O(0.25, 'neutral', [`Chris spends ages measuring everything twice. By the time he is finished, everyone has just walked round.\nChris: "Fine. But mine would have been better."`], [['time', -2], ['funny']]),
      ]),
    ],
  },

  hyrisha: {
    lines: {
      returned: ['"{d}... I\'m so sorry. I\'m so, so sorry."'],
      mishap: ['"Oh no, {v}! Are you okay? I\'m not laughing! I\'m... I\'m laughing a tiny bit."', '"{v}, come here. Hug. Then we never speak of it."'],
      mishapdeath: ['"No... {v}... I should have been faster."'],
    },
    convos: [
      P('hyr_wrongway', 'tense', [['me', '"I\'ll lead them away!"'], ['-', 'Hyrisha sprints off at incredible speed. In completely the wrong direction. Straight past the danger and back again.'], ['b', '"HYRISHA, THE OTHER WAY!"'], ['me', '"I know! I\'m doing a lap!"']]),
    ],
    options: [
      X('hyr_hug', ['people'], `Let Hyrisha win them over with kindness`, `She hugs first and asks questions later.`, [
        O(0.5, 'item', [`Hyrisha walks straight up to the scared stranger and hugs them. Three seconds later they are crying, laughing, and giving the group {loot}.\nHyrisha: "Everyone just needs a hug sometimes!"`], [['loot'], ['mem', 'clutch', 'v', 1]]),
        O(0.3, 'neutral', [`The stranger does not want a hug. Hyrisha hugs them anyway. It is very awkward for everyone.`], [['time', -1], ['funny']]),
        O(0.2, 'hurt', [`Hyrisha goes in for the hug. The stranger panics and swings at her.\nHyrisha: "Ow! That's okay! I still forgive you!"`], [['hurt', 'v', 1]]),
      ]),
    ],
  },

  hiwi: {
    sigChance: { cast: 0.25, party: 0.05 },
    lines: {
      sig: ['"Bravo. SYBAU. I am begging you."', '"Hold still. I am a medic, not a magician. Also, I am taking a quick selfie first."', '"Everyone smile! No? Okay. Apocalypse selfies are harder than they look."', '"If anyone gets hurt, come to me. If Bravo gets hurt, also come to me, but slower."'],
      returned: ['"I am NOT filming this. ...Okay, I filmed a bit."'],
      mishap: ['"I got that on video. I\'m not deleting it, {v}. It\'s evidence."', '"{v}, sit still. Medic coming. Camera also coming."'],
      mishapdeath: ['"I filmed everything today. I wish I hadn\'t filmed that."'],
    },
    convos: [
      P('hiw_nofilm', 'tense', [['b', '"Hiwi, help! It\'s got me!"'], ['me', '"Hold on, the angle is..."'], ['b', '"HIWI!"'], ['-', 'Hiwi drops the phone, grabs the nearest broom and hits the {z} so hard the broom snaps.'], ['me', '"...Did anyone film that? Nobody filmed that? Typical."']], { cats: ['emergency', 'zombie'] }),
      P('hiw_proper', 'calm', [['b', '"Hiwi, is my arm supposed to bend like that?"'], ['me', '"No."'], ['-', 'Hiwi fixes it in two seconds flat. It is genuinely impressive.'], ['me', '"Don\'t make it a whole thing."']]),
    ],
  },

  dardan: {
    sigChance: { cast: 0.3, party: 0.06 },
    lines: {
      sig: ['"Look at the birds. They have all gone quiet. Birds know things before we do."', '"Smell that? Rain is coming. And something else. Something dead."', '"I miss my animals. The sheep did not try to eat me. Usually."', '"You can tell how big that thing was from the footprints. Too big. Moving on."', '"Even the worst day on the farm was better than this. And I once had to deliver a calf in a thunderstorm."', '"Leave the hedgehog alone. He has enough problems."', '"Nature always wins in the end. I just hope it is on our side."', '"Fox went that way. Foxes avoid danger. I say we follow the fox."', '"That dog is scared, not dangerous. Just let it pass. Gently."', '"Stop. Stand still. Let the deer go first. Never get between a deer and where it is going."'],
      returned: ['"Had a ram like that once. Wouldn\'t stay in the field either."'],
      calm: ['"We should head for the farmland. I\'ve waited my whole life for my skills to be useful."', '"You can tell a lot from a cowpat. You don\'t want to know what."'],
      mishap: ['"Did that to myself once with a gate. Different gate. Same face."', '"{v}, I\'ve seen a sheep do better. And sheep are idiots."'],
      mishapdeath: ['"Lost a good dog like that once. Stupid accident. Never got over it."'],
    },
    convos: [
      P('dar_dog', 'calm', [['-', 'A scared, scruffy dog peers out from under a car.'], ['me', '(crouching down, very gently) "Hey, buddy. Hey. You\'re alright."'], ['b', '"Dardan, we don\'t have time..."'], ['me', '"There is ALWAYS time for a dog."']], { w: 2 }),
      P('dar_nature', 'calm', [['me', '"Listen. No birds. No insects. Nothing."'], ['b', '"Is that bad?"'], ['me', '"Nature only goes quiet when something is hunting."']]),
      P('dar_farm', 'calm', [['me', '"I think we should head for the farmland."'], ['b', '"Why?"'], ['me', '"Because I\'ve been waiting my entire life for my skills to become useful."'], ['b', '"What skills?"'], ['me', '"Gates. I am VERY good with gates."']], { w: 2 }),
      P('dar_fence', 'tense', [['b', '"Should we help him?"'], ['c', '"I think we should give him a moment."'], ['-', 'Dardan is hanging off a fence by his underwear.'], ['me', '"THE ZOMBIES ARE COMING!"'], ['b', '"Okay, NOW we help him."']], { cats: ['hazard', 'zombie', 'travel'] }),
      P('dar_animals', 'calm', [['-', 'A very sick-looking crow lands nearby and stares at Dardan.'], ['me', '(nodding slowly) "Mm. Mm-hm. Right."'], ['b', '"What is it saying?"'], ['me', '"It says go left. Also it\'s had a rough week."']]),
    ],
    options: [
      X('dar_animal', ['hazard', 'search', 'blocker'], `Dardan tries to talk to the infected animal`, `"It's still an animal. Mostly."`, [
        O(0.4, 'good', [`Dardan crouches and makes a low noise in his throat. The infected animal stops. Stares. And trots off, showing everyone a safe way through.\nDardan: "They always know the way. Always."`], [['hero'], ['mem', 'clutch', 'v', 1], ['funny']]),
        O(0.35, 'hurt', [`Dardan: "Easy, girl. Easy..."\nIt is not easy. It is not a girl. It bites him on the hand.\nDardan: "Had worse from a goose. I keep saying that. It keeps being true."`], [['hurt', 'v', 1], ['mem', 'blunder', 'v', 0]]),
        O(0.25, 'neutral', [`Dardan and the animal have a long, silent staring contest. The animal wins. Everyone goes round.`], [['time', -1], ['funny']]),
      ]),
    ],
  },

  sonila: {
    sigChance: { cast: 0.25, party: 0.05 },
    lines: {
      sig: ['"I did a full set of acrylics last week. They have survived more than most people."', '"Everyone okay? Show me your hands. ...Oh, these cuticles. We will talk about these cuticles later."', '"When this is over, free nails for everyone. On me. You have all earned it."', '"Nobody worry, I have got a nail file. It is not a weapon. It could be a weapon."', '"I just chipped my gel. In the middle of the apocalypse. I am not okay."'],
      returned: ['"That isn\'t {d}. {d} would never. Keep telling yourselves that."'],
      mishap: ['"{v}! Are you hurt? Show me. ...Okay, I\'m going to laugh later, but right now, let me look."', '"It\'s okay, {v}. It happens to everyone. It does not happen to everyone."'],
      mishapdeath: ['"I was right there. I was RIGHT THERE."'],
    },
    convos: [
      P('son_nail', 'tense', [['me', '"Nobody move."'], ['b', '"What is it? Is it a zombie?"'], ['me', '"...I broke a nail."'], ['b', '"SONILA."'], ['me', '"It was a GEL nail! Do you know how long those take?"']], { w: 2 }),
      P('son_kind', 'calm', [['me', '"Everyone okay? Has everyone had water? Show me your hands. Oh, your hands, {b}. We need to talk about your hands."'], ['b', '"They\'re fine!"'], ['me', '"They\'re crying out for a cuticle oil."']]),
      P('son_fall', 'calm', [['me', '"Everyone careful, the floor\'s wet here."'], ['-', 'Sonila slips on the wet floor, goes completely flat, and gets straight back up.'], ['me', '"...As I was demonstrating."']], { env: ['city', 'ship'] }),
    ],
  },

  isma: {
    sigChance: { cast: 0.3, party: 0.06 },
    lines: {
      sig: ['"Sus. Everyone, sus. I am trying to think."', '"If one more person says something stupid, I am blocking them. In real life. I will find a way."', '"Sus, {other}. Just... sus."', '"Blocked. Whatever that was, blocked."', '"I have blocked people for less than this."', '"Can we all sus for five minutes? Just five?"', '"Report. Block. Move on. That is how I live my life."'],
      returned: ['"Blocked. {d}, you are blocked. In this life AND the next."'],
      mishap: ['"Blocked. {v}, you are blocked. That was too embarrassing to be associated with."', '"Oh, I am screenshotting this memory forever, {v}."'],
      mishapdeath: ['"...I\'d unblock everyone in the world to undo that one."'],
    },
    convos: [
      P('ism_dud1', 'calm', [['toddy', '"What if we built a raft out of zombies?"'], ['me', '"Sus."'], ['toddy', '"I didn\'t finish."'], ['me', '"Sus ANYWAY."']], { need: ['toddy'], w: 2 }),
      P('ism_dud2', 'calm', [['bravo', '"I have had the best idea of my life."'], ['me', '"Sus, Bravo."'], ['bravo', '"You haven\'t even heard it!"'], ['me', '"I have heard your other ideas."']], { need: ['bravo'], w: 2 }),
      P('ism_dud3', 'tense', [['b', '"Okay, okay, okay, what do we do, what do we DO..."'], ['me', '"SUS. Everyone sus. Breathe. Then panic quietly."']]),
      P('ism_block1', 'people', [['me', '"Before anyone says anything: no. Nobody new is joining."'], ['b', '"You haven\'t even met them."'], ['me', '"And I would like to keep it that way. Blocked."']], { w: 3 }),
      P('ism_block2', 'people', [['b', '"They seem nice. Maybe they could come with us?"'], ['me', '"Absolutely not. The group chat is full."'], ['b', '"We don\'t HAVE a group chat."'], ['me', '"And if we did, they wouldn\'t be in it."']], { w: 3 }),
      P('ism_block3', 'people', [['me', '(narrowing her eyes at the stranger) "Mm. No. Blocked."'], ['b', '"You can\'t block people in real life, Isma."'], ['me', '"Watch me."']], { w: 3 }),
      P('ism_trip', 'calm', [['me', '"Honestly, the amount of stupid things you lot do..."'], ['-', 'Isma walks straight into a lamp post.'], ['b', '"You were saying?"'], ['me', '"You are ALL blocked."']], { env: ['city', 'ship'] }),
      P('ism_report', 'tense', [['-', 'A {z} lurches round the corner.'], ['me', '"Right. That is it. I\'m reporting this whole street."'], ['b', '"To WHO?"'], ['me', '"I will FIND someone."']], { env: ['city'] }),
    ],
    options: [
      X('ism_blockthem', ['people'], `Let Isma block them (nobody new joins)`, `Isma has already decided. The answer is no.`, [
        O(0.5, 'neutral', [`Isma steps forward, folds her arms and says one word: "Blocked."\nThe stranger opens their mouth. Isma raises one finger. "Sus."\nThey leave. Nobody new joins the group. Isma looks extremely satisfied.`], [['funny']]),
        O(0.3, 'item', [`Isma: "You are not joining. Blocked. But you can leave that {loot} here, as a fee."\nAmazingly, they do.`], [['loot'], ['funny']]),
        O(0.2, 'danger', [`Isma: "Blocked."\nThe stranger does not take being blocked well. At all. They shove {r} on the way out, straight into danger.`], [['em', 'r']]),
      ]),
    ],
  },

  doa: {
    sigChance: { cast: 0.3, party: 0.06 },
    lines: {
      sig: ['"When this is over, I am baking everyone a cake. A massive one. Three tiers."', '"You know what this situation needs? A Victoria sponge. It would not fix anything. But still."', '"I have been thinking about buttercream for about twenty minutes. Is that normal under pressure?"', '"This reminds me of when my soufflé collapsed. Terrifying. Loud. Nobody came out of it the same."', '"If anyone finds flour, sugar and eggs, tell me straight away. It is an emergency. A baking emergency."', '"Cakes are like plans. If you rush them, they sink in the middle."', '"I could make a cake out of what is in this cupboard. It would be a terrible cake. But it would be a cake."', '"Nobody panic. Breathe in. Think about a warm cinnamon bun. Breathe out."', '"My cupcakes have won prizes. I am just saying. In case anyone needs morale."', '"I wonder if zombies like cake. Everyone likes cake. Maybe that is how we win."'],
      returned: ['"{d}... I saved you a slice of cake. I\'m not giving it to you now."'],
      mishap: ['"Oh {v}! Sit down, I\'ve got a biscuit somewhere. A biscuit fixes most things."', '"{v}, that was like the time I dropped a whole trifle. But worse. And on you."'],
      mishapdeath: ['"I was going to bake {v} a cake when this was over..."'],
    },
    convos: [
      P('doa_cake1', 'calm', [['me', '"If you could have any cake right now, what would it be?"'], ['b', '"Doa, focus."'], ['me', '"I AM focusing. On cake."'], ['b', '"...Chocolate fudge."'], ['me', '"See? Morale."']], { w: 2 }),
      P('doa_cake2', 'calm', [['me', '"I keep thinking about the cake I left in the oven when all this started."'], ['b', '"That cake is long gone, Doa."'], ['me', '"It was a lemon drizzle. Have some respect."']]),
      P('doa_rumble', 'tense', [['-', 'A deep, terrible growl echoes round the room. Everyone freezes.'], ['b', '"What WAS that?"'], ['-', 'Another growl.'], ['me', '"...That was my stomach. Sorry. I skipped breakfast."']]),
      P('doa_measure', 'calm', [['b', '"How did you know it would take exactly six minutes?"'], ['me', '"Baking. Everything is baking if you think about it."'], ['b', '"That makes no sense."'], ['me', '"And yet I\'m right."']]),
    ],
  },

  toddy: {
    sigChance: { cast: 0.35, party: 0.07 },
    lines: {
      sig: ['"Okay, hear me out. What if we all just... ran at them? Screaming?"', '"New idea. We climb on the roof and jump from roof to roof. Like in the films."', '"What if we disguise ourselves as zombies? Moan a bit. Walk funny. I am already halfway there."', '"Hear me out: shopping trolley. Downhill. All of us. Trust me."', '"What if we catch one and keep it as a pet? Train it. Give it a name. I would call it Kevin."', '"Easy. We tie all our shoelaces together and abseil down. How hard can it be?"', '"Has anyone tried just asking them nicely to go away?"', '"I say we split up. That always works in films. Wait, no. It never works in films."', '"What if we lie down and pretend to be asleep? You cannot eat someone who is asleep. That would be rude."', '"Cannonball into the river? Cannonball into the river."'],
      returned: ['"Fair play, {d}. Even I wouldn\'t have come back for more."'],
      mishap: ['"Respect, {v}. That was almost as stupid as one of my plans."', '"That\'s going in the hall of fame, {v}. Right next to me."'],
      mishapdeath: ['"I always thought it\'d be me. Doing something daft. Not {v}."'],
    },
    convos: [
      P('tod_idea1', 'calm', [['me', '"Okay. Hear me out."'], ['b', '"No."'], ['me', '"We all get in a wheelie bin and roll to safety."'], ['b', '"How many people fit in a wheelie bin, Toddy?"'], ['me', '"...Depends how much we believe."']], { w: 2 }),
      P('tod_idea2', 'tense', [['me', '"I\'ve got it! We pretend to be zombies!"'], ['b', '"That\'s actually..."'], ['me', '(already moaning and limping towards them) "Uuuuurgh."'], ['b', '"...TODDY, COME BACK!"']]),
      P('tod_jump', 'tense', [['me', '"I can jump that!"'], ['b', '"Toddy, NO."'], ['-', 'Toddy jumps it. He clears it by a mile and lands perfectly.'], ['me', '"...I did not expect that either."']], { cats: ['hazard', 'zombie'] }),
      P('tod_cool', 'calm', [['me', '(leaning against a wall, trying to look cool) "Yeah. I\'ve got this."'], ['-', 'The wall is a door. It opens. Toddy disappears backwards.'], ['me', '(from the floor) "Still got this."']], { env: ['city', 'ship'] }),
    ],
    options: [
      X('tod_slide', ['em'], `Toddy does an action-movie slide across the car bonnet`, `He has seen it in films. Loads of films.`, [
        O(0.4, 'good', [`Toddy runs, leaps and slides perfectly across the bonnet like he has done it a thousand times. He lands, turns and pulls {t} clear.\nToddy: "Hat stays on. Every time."`], [['hero'], ['mem', 'clutch', 'v', 1]]),
        O(0.4, 'hurt', [`Toddy slides. He sticks halfway. He squeaks to a stop in the middle of the bonnet and rolls off the side.\nToddy: "That works in films!"\n{r}: "Films use STUNT DOUBLES!"`], [['hurt', 'v', 1], ['mem', 'blunder', 'v', 0], ['funny']]),
        O(0.2, 'danger', [`The slide is perfect. The landing is right in front of another {z}. It goes for {r}.`], [['em', 'r']]),
      ], { notT: true, env: ['city'] }),
    ],
  },

  hatice: {
    sigChance: { cast: 0.35, party: 0.07 },
    lines: {
      sig: ['(stroking Kheria) "It is okay, baby. Mummy is here. Nothing is going to get you."', '"Kheria has gone very still. Kheria only goes still when something is wrong."', '"If anything happens to Kheria, I am fighting every zombie personally."', '"Kheria is purring. That means we are safe. Or she is hungry. One of the two."', '"Has anyone got any treats? Kheria is being SO brave."', '"Kheria does not like this place. And honestly? Neither do I."', '"Shh. Kheria is listening. Her ears are pointing that way."', '"Kheria just sneezed. Bless you, my darling. Everyone say bless you."'],
      returned: ['"Kheria hissed at the door. Kheria KNEW it was {d}."'],
      mishap: ['"Kheria, look away. Don\'t look at {v}. It\'s not for kittens."', '"{v}, even Kheria wouldn\'t have done that. And she eats plastic."'],
      mishapdeath: ['"Kheria loved {v}. She never sat on anyone else\'s feet like that."'],
    },
    convos: [
      P('hat_kheria1', 'calm', [['b', '"Hatice, does Kheria ever get scared?"'], ['me', '"Kheria is scared of nothing. Except the hoover."'], ['b', '"Not zombies?"'], ['me', '"Zombies are not as loud as the hoover."']], { w: 2 }),
      P('hat_kheria2', 'tense', [['-', 'Kheria\'s fur stands up all along her back.'], ['me', '"Everyone stop. NOW."'], ['-', 'A {z} stumbles out of a doorway right where they were about to walk.'], ['me', '"Good girl, Kheria. Good, good girl."']]),
      P('hat_smart', 'tense', [['-', 'Kheria hisses at a closed door and refuses to move.'], ['me', '"Nobody open that door."'], ['b', '"It\'s just a door."'], ['me', '"Kheria says no. We listen to Kheria."'], ['-', 'Something thuds against the inside of the door. Hard.']]),
    ],
  },

  gaza: {
    lines: {
      returned: ['"{d} respawned on the wrong team. That\'s so unfair."'],
      mishap: ['"Bro just got clipped by real life, {v}. No respawn on that one. Well, there is. But still."', '"That\'s a fail compilation clip, {v}. Top three."'],
      mishapdeath: ['"No respawn... I keep saying it. I never thought about it."'],
    },
    convos: [
      P('gaz_upside', 'calm', [['me', '"Trust me, I\'m great with maps."'], ['-', 'Ten minutes later.'], ['b', '"Gaza, the map is upside down."'], ['me', '"...So technically we\'ve been going the right way for upside-down people."']]),
      P('gaz_clutch', 'tense', [['me', '"Hold. Hold. Hold..."'], ['b', '"WHAT ARE WE HOLDING FOR?"'], ['-', 'The {z} trips over a kerb right in front of them. Exactly as Gaza waited for.'], ['me', '"Timing. Ranked matches teach you timing."']]),
    ],
  },

  loni: {
    lines: {
      returned: ['"I\'ve always wanted a rematch with {d}. Not like this, though."'],
      mishap: ['"HA! {v}! I mean... are you okay? HA!"', '"{v}, if you wanted a fight that badly, you could have asked me."'],
      mishapdeath: ['"I wanted to go down swinging. {v} deserved that too."'],
    },
    convos: [
      P('lon_wait', 'tense', [['me', '(hair shooting straight up) "I\'m going in!"'], ['b', '"Loni, wait, it\'s..."'], ['-', 'Loni charges. It is a mannequin. He wins.'], ['me', '"...Still counts."']], { env: ['city', 'ship'] }),
      P('lon_think', 'calm', [['me', '"What if we just... didn\'t fight this one?"'], ['-', 'Everyone turns and stares at Loni.'], ['me', '"What? I can have a plan. It\'s a good plan. We sneak."'], ['b', '"Who are you and what have you done with Loni?"']]),
    ],
  },

  ikram: {
    lines: {
      returned: ['"I had a feeling we\'d see {d} again. I hate being right."'],
      mishap: ['"{v}. I saw that coming. I did not say anything. I regret nothing."', '"I have seen that happen once before. Also embarrassing."'],
      mishapdeath: ['"I didn\'t see that coming. I always see things coming."'],
    },
    convos: [
      P('ikr_wrong', 'calm', [['me', '"This way. I know this place."'], ['-', 'Ikram walks confidently into a broom cupboard and closes the door.'], ['-', 'A long pause. The door opens.'], ['me', '"...It used to be a corridor."']], { env: ['city', 'ship'] }),
    ],
  },
};

// Budz is not one of the built-in crew. A character the streamer creates called
// Budz gets this personality: epic quests, fantasy-adventure talk, and speeches
// at exactly the wrong moments.
export const BUDZ = {
  sigChance: { cast: 0.6, party: 0.15, tense: true },
  they: 'he', birthday: null, sign: null,
  lines: {
    sig: ['"This reminds me of the Mines of Moria. Dark, dusty, and something is definitely living in here."', '"Gandalf would know what to do. Gandalf always knew what to do. Mostly he said "run"."', '"We are like the Fellowship. Except the Fellowship had a wizard, an elf and a plan."', '"Frodo walked all the way to Mordor with hairy feet and no shoes. We can make it to the next street."', '"If Sam can carry Frodo up a volcano, I can carry this backpack up some stairs."', '"Even the smallest person can change the course of the future. I am the smallest person. Watch this."', '"Is it too late to go back to the Shire? I would like to go back to the Shire."', '"What we need right now is an army of the dead. Wait, no. We have that. That is the problem."', '"These zombies are like the Nazgûl. Except they shuffle. And moan. And there are loads more of them."', '"In Rivendell, they would have had a council about this. A long one. With snacks."', '"Aragorn would have given a speech by now. Shall I? I feel like I should."', '"Somebody needs to light the beacons. Metaphorically. Or actually. Has anyone got a lighter?"', '"Fly, you fools! ...Sorry. I have always wanted to say that."', '"This is like Helm\'s Deep. Outnumbered, surrounded, and someone has definitely forgotten the horses."', '"An elf would have seen that coming. An elf sees everything. I really wish we had an elf."', '"Legolas could have taken that out from a mile away. Has anyone got a bow? A stick? Anything?"', '"I feel like Bilbo. I just wanted a quiet life and a second breakfast, and now look."', '"Gollum would love this place. Damp. Dark. Fish bones everywhere."', '"The road goes ever on and on. And on. And on. Are we nearly there?"', '"Mordor had better security than this place. And Mordor had a giant flaming eye."', '"Do not trust anything you find in here. That\'s how Bilbo got the ring. Look how that turned out."', '"I would like everyone to know that Gimli would have been VERY good at this bit."', '"If I see one more door with no handle, I am going to start speaking Elvish at it. That is how you open doors in Moria."', '"Every fellowship needs a Boromir. Someone who wants to do the risky thing. Toddy, it is you."', '"Treebeard said do not be hasty. I am saying do not be hasty. We are being VERY hasty."', '"One does not simply walk past a vending machine. One checks it for snacks."', '(touching the ring on his necklace) "Do not worry. It is not THAT ring. Probably."', '"This is the bit in the film where the music goes quiet. I do not like it when the music goes quiet."'],
    returned: ['"{d}... you have passed into the shadow. And come back out of it. Rude."', '"Not all who wander are lost. {d} is VERY lost."'],
    calm: ['"This is just like the old fantasy stories. A small fellowship, a long road, and a terrible dark tower at the end."', '"One does not simply walk into a shopping centre in the apocalypse. But we will."', '"We need a wizard. Has anyone got a wizard?"', '"I would follow any of you to the end of the world. Which is handy, because here it is."'],
    tense: ['"STAND, MY FRIENDS! STAND AND... no, actually, run. RUN!"', '"They shall not pass! ...They are passing. Okay. Plan B."', '"Remember the great battle at the fortress! Remember it!"'],
    win: ['"A victory worthy of song! I will write the song. It will be very long."', '"The fellowship holds! For now!"'],
    fail: ['"Even in the old tales, things went wrong in the middle bit."', '"This is the dark chapter. There is always a dark chapter."'],
    hurt: ['"{h}, rest. A true hero must heal before the final battle."'],
    ouch: ['"Tis but a flesh wound! Wrong film. It still hurts."'],
    item: ['"{item}! A relic of great power! ...Or just a {item}."'],
    mishap: ['"{v}, the bards will sing of this. Unfortunately."', '"Even the greatest heroes stumble, {v}. Not usually like THAT, but still."'],
    mishapdeath: ['"{v}... a true member of the fellowship. Gone, like a hero. Well. Like a hero who tripped."'],
  },
  convos: [
    P('bud_helm', 'tense', [['me', '"Remember the great siege of the fortress? Outnumbered, surrounded..."'], ['b', '"Budz, that was a film."'], ['me', '"And yet the lesson remains!"'], ['b', '"What lesson?!"'], ['me', '"...Have more horses."']], { w: 2 }),
    P('bud_speech', 'tense', [['me', '"My friends! There may come a day when we give up..."'], ['b', '"BUDZ, IT\'S RIGHT BEHIND YOU."'], ['me', '"...but it is NOT TODAY! RUN!"']], { w: 2 }),
    P('bud_quest', 'calm', [['me', '"So. Our quest. We carry the precious supplies to the far mountain..."'], ['b', '"It\'s a car park."'], ['me', '"...to the far car park, where our destiny awaits."']], { env: ['city'] }),
    P('bud_count', 'calm', [['b', '"How many fantasy references is that today, Budz?"'], ['me', '"Not nearly enough."']]),
    P('bud_second', 'calm', [['me', '"I\'m hungry. Is it time for second breakfast?"'], ['b', '"We haven\'t had FIRST breakfast."'], ['me', '"Then we are behind on breakfasts. This is a crisis."']]),
    P('bud_ring', 'calm', [['me', '(holding up a shiny washer from the floor) "My precious..."'], ['b', '"Put it down."'], ['me', '"...Fine. But it was calling to me."']]),
    P('bud_eagles', 'tense', [['me', '"Where are the giant eagles when you need them?!"'], ['b', '"There are no eagles, Budz!"'], ['me', '"That is EXACTLY the problem with this apocalypse!"']]),
  ],
  options: [
    X('bud_speech', ['blocker', 'em', 'people'], `Budz gives an epic battle speech`, `Rousing. Long. Possibly too long.`, [
      O(0.4, 'good', [`Budz climbs onto a bin.\nBudz: "My friends! Today we are not survivors. We are LEGENDS!"\nSomething about it works. Everybody charges as one and the way is cleared before anyone has time to be scared.\nBudz: "Someone write that down."`], [['hero'], ['mem', 'clutch', 'v', 1], ['funny']]),
      O(0.35, 'neutral', [`Budz begins.\nBudz: "In the ancient tales, when the darkness came..."\nTwelve minutes later, he is still going. Everyone sneaks round while he talks.\nBudz: "...and THAT is why we never give up! ...Where is everyone?"`], [['time', -2], ['funny']]),
      O(0.25, 'danger', [`Budz: "FRIENDS! HEAR ME! WE SHALL..."\nEverything nearby hears him. It comes for {r}.\nBudz: "...Maybe a quieter speech next time."`], [['em', 'r'], ['mem', 'blunder', 'v', 0]]),
    ]),
    X('bud_quest', ['travel'], `Let Budz pick the path "like a true ranger"`, `He has read the books. All the books. (Random route.)`, [
      O(0.5, 'good', [`Budz kneels, touches the ground, sniffs the air.\nBudz: "This way. The ground does not lie."\nIt is a perfect route. Nobody knows how.`], [['moveRandom'], ['time', 1], ['mem', 'clutch', 'v', 1]]),
      O(0.3, 'neutral', [`Budz leads them on a long, scenic, deeply unnecessary detour.\nBudz: "The long road is the road of heroes."\nEveryone: "The long road is the LONG road."`], [['moveRandom'], ['time', -2], ['funny']]),
      O(0.2, 'danger', [`Budz: "Fear not! This path is safe!"\nThe path is not safe. Something comes for {r}.`], [['moveRandom'], ['em', 'r']]),
    ]),
  ],
};
