// Doctor, identity, ink/action/glass, imagery (portrait/hero/editorial), cut, grid, tracks, content layout, visit focus, patient observation
const rows=`
Ayaan Khanna|Midnight acoustics|133960 a53351 c1e4ff|14 15 10|48% 13% 34% 14% / 40% 17% 38% 14%|TTP IBP LLP SSS|31 28 41|2514|Hearing in a crowd|Which words get lost when several people speak at once?
Dev Malhotra|Sandalwood|704324 00615e ffd9ae|46 47 45|12% 12% 46% 46% / 12% 12% 31% 31%|PTT PIS PBS PLS|38 36 26|4031|Changes in one ear|Can you hear a difference when you switch sides on the phone?
Kiran Nair|Reef|064e52 a63529 a8ede1|32 33 31|48% 48% 12% 35% / 33% 42% 13% 28%|TTP IIP BBP SSL|30 31 39|1243|A blocked nose|Does the blocked side change when you lie down?
Arvind Rao|Mulberry silk|672341 155586 f5ccdb|28 30 29|16% 48% 47% 16%|TPI TPB SPL|34 36 30|5350|Sounds only you hear|Is the sound steady or does it come and go?
Neel Shah|Slate studio|354963 85334d ccdce8|24 43 39|8% 35% 9% 35%|PT PI PB SL|42 58|0425|A voice that tires|How does your voice sound after a long call?
Isha Menon|Forest echo|164d39 a53346 bee3be|86 59 57|46% 40% 44% 22% / 36% 48% 32% 24%|TTS PIS PBS PLL|41 33 26|3102|A child’s hearing|What have teachers noticed about following spoken instructions?
Naina Verma|Peach quartz|823f36 245281 fdd7c2|70 71 77|50% 50% 50% 50%|STP SIP SBP SLP|25 37 38|4531|Throat discomfort|Is it more noticeable when you speak or when you swallow?
Meera Sen|Indigo stage|363579 8f345c d5d2ff|82 83 84|44% 10% 16% 44% / 49% 10% 14% 39%|TTT PII PBL PSS|40 26 34|2013|Finding your vocal range|Which notes or phrases feel harder than usual?
Kavita Dutta|Warm pewter|554c42 863036 e9deca|109 37 63|24% 24% 48% 12%|PTT PIB PLL SSS|40 34 26|1354|A hearing report|Which parts of your last hearing test would you like explained?
Rhea Kapoor|Lagoon|065367 952d52 a6e5f2|74 75 76|13% 43% 43% 14% / 10% 31% 37% 18%|TTP SSP IBP LLP|31 27 42|5240|When the room spins|What were you doing when the sensation began?
Vikram Suri|Graphite|343c49 9a3a22 dce4ed|62 23 27|40% 9% 40% 9% / 27% 16% 30% 22%|PTS PIS PBL|39 32 29|0423|Working around noise|At what point in a shift does listening become difficult?
Sahil Jain|Copper air|7a351e 0b6162 f8cfac|54 55 56|33% 28% 12% 50%|TP IP LP BS|54 46|3142|Breathing during sleep|Has anyone noticed changes in the sound of your breathing?
Mihir Bhat|Moss light|385125 773454 e1edb4|58 60 87|14% 47% 16% 13% / 13% 39% 20% 21%|TTT IPB IPL SSS|32 39 29|4501|Seasonal congestion|When do you first notice a change each year?
Ajay Pillai|Porcelain|214774 a13325 c5dcff|41 51 52|34% 34% 46% 46% / 19% 19% 48% 48%|PT PI PS BL|45 55|1235|Listening with a device|In which rooms do you most often adjust the volume?
Kabir Das|Plum resonance|593058 006458 f3d1ee|36 67 68|10% 10% 46% 10% / 17% 12% 41% 19%|TTP IIP LBP SSP|34 26 40|5314|Your speaking day|When does speaking start to feel like an effort?
Shreya Bose|Apricot shell|7c4332 434898 ffdbbc|101 20 21|50% 38% 47% 39% / 43% 48% 37% 49%|PTT PII PSS LLB|41 30 29|2050|Swallowing concerns|Which meals have felt different lately?
Aditi Roy|Ultramarine|173f82 8e303f c2d5ff|100 42 11|26% 7% 26% 44%|STT SPI SPB LLL|24 41 35|3542|Sounds in a classroom|Are instructions easier to follow from the front of the room?
Leena Shah|Soft garnet|782d3b 005969 f7cbd2|99 69 35|39% 15% 15% 39% / 42% 19% 13% 37%|TT PI PL SB|55 45|0124|An ear that feels full|Does the pressure change when you travel?
Anita Iyer|Volcanic violet|432d69 963636 d6c9f8|102 81 65|43% 42% 22% 22%|PTT PIS PLS PBB|37 37 26|4231|Your sense of smell|Which familiar scent did you notice was missing?
Pooja Rao|Eucalyptus|23534c 893652 c7ecde|107 89 92|17% 36% 12% 42% / 25% 25% 23% 34%|TTP ILP BBP SSS|31 29 40|1405|A school hearing check|What did the school ask you to follow up on?
Rahul Mehta|Night radio|193253 98432a b9d8ef|50 49 48|50% 18% 44% 43% / 35% 15% 39% 36%|TPB TPI LPS|34 38 28|5312|Listening on the phone|Is a familiar voice harder to recognise on certain calls?
Rishi Anand|Champagne brass|685022 354597 fee6ad|19 12 7|22% 22% 10% 48% / 34% 34% 17% 38%|PTT PII LBB SSS|43 28 29|2540|Ear examination notes|What was the first change you noticed in the affected ear?
Sanjay Kulkarni|Ocean current|00536b 9a334f bde9ff|94 16 34|12% 49% 49% 35% / 17% 34% 49% 30%|TTT IIS PBS PLS|43 31 26|4015|Tracking hearing over time|What sounds can you still hear easily?
Adil Ahmed|Rosewood|652833 155666 ffd5c8|95 38 79|41% 11% 33% 18% / 43% 12% 23% 28%|TTP ISP BSP LLP|35 25 40|1253|Recurring throat problems|How much time passes between episodes?
Sameer Kulkarni|Cypress|334d37 963723 d5e6bd|93 88 18|9% 28% 49% 9%|PT PI SB SL|46 54|3421|Hearing music clearly|Do familiar songs sound less clear than they used to?
Tara Joshi|Frosted lilac|5b3c75 026465 e9d9ff|111 91 85|47% 47% 33% 13% / 45% 38% 27% 17%|TPI BPI LSS|33 37 30|5104|Feeling unsteady|How would you describe the sensation in your own words?
Sonal Patel|Blue steel|213c51 95334c cce9f6|90 72 73|35% 15% 49% 14% / 22% 13% 42% 21%|PTT PBL PII SSS|40 25 35|0352|An earache diary|When does the discomfort return?
Maya Thomas|Persimmon|793c28 185581 ffe0b8|78 53 80|49% 20% 24% 49% / 36% 27% 15% 40%|TT IP BP SP LL|56 44|4530|A first visit with a child|What would your child like the doctor to know?
Diya Nanda|Jade mist|135349 833d64 bce6d1|112 64 8|22% 42% 42% 22% / 19% 49% 44% 18%|PPT PPI PPB SSL|28 25 47|2013|Your ear care history|Which past examination would you like to discuss?
Priya Kumar|Claret concert|58223c 1a5b74 f3bdd6|113 61 25|49% 29% 42% 19% / 49% 30% 37% 16%|TTP LIP BSP BSP|30 30 40|1245|Conversations at home|When is it hardest to follow a family conversation?
`.trim().split('\n')
const hp=require('../homeopathy-35-64/editions.cjs');
module.exports=n=>{const i=n-24,[name,label,palette,media,frame,areas,tracks,v,guide,question]=rows[i].split('|'),[brand,accent,pop]=palette.split(' ').map(c=>'#'+c),[doc,photo,room]=media.split(' ').map(Number),[about,service,notes,contact]=[...v].map(Number),gender=Math.floor(i/5)%2?'female':'male',{title,body}=hp(35+(i*7+9)%30);
return {name,label,brand,accent,pop,doc,photo,room,frame,areas,tracks,about,service,notes,contact,guide,question,gender,title,body,i,n,slug:'microsite-ent-'+n+'-'+gender}}

