// A row describes a practice, its photography, portrait silhouette and composition.
// T title · P portrait · I profile · B booking · S stats · L links
const rows=`
Nikhil Joshi|Verdigris|10514b b23f27 c2ede3|Fraunces|DM Sans|2 24 4|49% 49% 49% 49%|TPS IPS BPS LPS|37 38 25|0312|A symptom timeline
Arjun Desai|Burnished clay|733a26 136257 fbd5ba|Space Grotesk|Inter|25 6 14|14% 45% 14% 45%|PT PI PB PL SS|44 56|1524|Your medicine list
Rohan Sethi|Tidal pool|133e74 9f3260 bde7f7|Outfit|Manrope|22 19 8|48% 7% 48% 7%|TT PI PS PB LL|50 50|2130|Getting ready for a video visit
Dev Bhat|Olive grove|414e17 96301c e4eebd|Lora|Public Sans|11 49 0|10% 10% 50% 50% / 9% 9% 35% 35%|TP IP SP BP LP|55 45|3441|Questions for your first visit
Kunal Roy|Ink and silver|30395a 8f3730 d3e5f5|Sora|Work Sans|58 15 21|9% 34% 34% 9%|PTT PIS PBS PLL|40 35 25|4053|Preparing for a follow-up
Neha Kapoor|Wild rose|782446 4d5085 ffd7dc|Playfair Display|Nunito Sans|10 29 28|50% 35% 50% 35% / 40% 50% 40% 50%|TTP ISP ISP BBP LLP|34 28 38|5204|Keeping a symptom diary
Ira Shah|Lagoon|005769 984921 a8efef|Plus Jakarta Sans|Figtree|62 34 5|32% 8% 40% 36%|PT PL PI PB PS|45 55|1051|Talking about sleep
Meera Vora|Iris glass|52388a a32654 e7dbff|Bodoni Moda|Inter|45 44 33|50% 50% 24% 24% / 38% 38% 24% 24%|TTP IIP BBP SSL|30 34 36|2323|Bringing medical reports
Anika Bose|Bay leaf|275540 814023 d4ead2|Marcellus|Mulish|32 39 26|8% 48% 12% 24%|TPP IPP BPP SSS LLL|48 27 25|3540|Describing a recurring concern
Tara Rao|Apricot|7d3918 763379 ffdab1|DM Serif Display|DM Sans|0 85 38|44% 12% 26% 44% / 50% 9% 21% 50%|TTT IPS BPS LPS|36 40 24|4212|Checking product labels
Kabir Sen|Deep marine|063d50 b53f22 abe2e4|Barlow|Source Sans 3|54 55 9|22% 42% 14% 16%|TP IP LP BP SS|54 46|5403|Your consultation priorities
Sameer Nair|Mulberry|62204d 165c71 f6cfe6|Libre Baskerville|Karla|50 1 27|27% 27% 48% 48% / 20% 20% 47% 47%|SPT SPI SPB SPL|24 38 38|0145|Comparing past appointments
Vivek Kumar|Ochre|634300 305283 ffe3a0|Manrope|Noto Sans|8 61 16|36% 4% 36% 22%|PTT PII PBB SLL|43 17 40|1432|Notes for a family visit
Amol Kulkarni|Frost|235283 992953 cfe2ff|Urbanist|IBM Plex Sans|18 11 36|11% 11% 41% 11%|TS IP BP LP|53 47|2251|Reviewing daily routines
Manav Iyer|Tea garden|285029 a73544 cef0b4|Bitter|Figtree|13 67 22|45% 45% 45% 8%|TTT PIS PBS PLS|38 39 23|3014|Recording skin changes
Avni Mehta|Orchid|773173 146558 f0cff5|Cormorant Garamond|Assistant|49 97 43|18% 48% 48% 18% / 22% 50% 50% 22%|TTP IIP LLP BBP SSS|33 24 43|4520|A list of questions
Leela Menon|Celadon|2c5b52 994013 d8f4de|Spectral|Manrope|27 91 18|49% 15% 49% 32%|PT PI PL PS PB|46 54|5113|Keeping track of allergies
Diya Das|Cardinal|832b36 294d81 fbd7c8|Epilogue|Hind Siliguri|17 103 31|24% 40% 8% 39%|TTT PII PBB PSL|42 28 30|0425|A review of earlier treatment
Rhea Anand|Lilac smoke|443773 9d4224 dfdaf8|Alegreya|Open Sans|47 29 41|49% 49% 49% 49% / 35% 35% 35% 35%|TPI TPB LPS|32 36 32|1301|Planning your next visit
Pooja Naik|Lemon balm|4a550e 8f2c47 edf1b5|Albert Sans|Nunito|9 44 10|37% 37% 9% 37%|PT PS PI PB LL|43 57|2043|Sharing your health history
Akhil Das|Midnight blue|152a65 933827 b2d7ff|IBM Plex Serif|DM Sans|61 79 12|8% 38% 8% 38% / 12% 26% 12% 26%|TTP IIP SSP BLP|26 34 40|3452|Describing changes since a visit
Rajat Pal|Cedar|653624 185568 f6c996|Figtree|Roboto|4 73 17|35% 9% 43% 9% / 48% 15% 32% 15%|TIP TBP LLP SSP|29 33 38|4201|Getting your records together
Harsh Reddy|Juniper|164946 a02643 b5e9d3|Vollkorn|Poppins|30 24 3|42% 18% 18% 42% / 44% 24% 24% 44%|PTT PII PLL PBB SSS|39 27 34|5502|When symptoms come and go
Sahil Jain|Graphite|343746 8c3658 dbe1e8|Archivo|Hanken Grotesk|26 6 13|6% 6% 32% 32% / 6% 6% 17% 17%|TTT ISP BSP LLP|36 24 40|0034|Writing down your main concern
Vinay Shetty|Periwinkle|434b91 922d32 d2dbff|Zilla Slab|Montserrat|59 19 37|47% 22% 47% 22% / 49% 35% 49% 35%|PTI PTB PSS PLL|39 30 31|1140|Preparing for an online review
Naina Verma|Sandalwood|763f21 6d3882 ffdfc3|Newsreader|Inter|36 85 42|48% 47% 16% 41%|TL IP BP SP|52 48|2513|Organising prescriptions
Asha Dutta|Peacock|0f4e61 973645 c4edff|Josefin Sans|Rubik|20 34 46|27% 9% 27% 9%|PTT PIS PLS PBB|41 35 24|3325|Talking through a care plan
Myra Patel|Fig|582456 00665b f4d2ed|Prata|Karla|52 39 32|43% 29% 13% 43% / 42% 40% 15% 45%|TT PP II BB SS LL|50 50|4102|Preparing a concise history
Kavya Rao|Spearmint|075b46 8b3541 bcf2ce|Raleway|Lexend|6 91 47|12% 46% 32% 12% / 20% 38% 46% 20%|TPI SPB SPL|35 37 28|5231|Keeping notes after your visit
Sonia Kapur|Dusk|492e66 8c4222 e2d0fa|Crimson Pro|Source Sans 3|48 97 23|28% 46% 28% 46% / 46% 28% 46% 28%|TTP ILP BBP SSP|30 30 40|0354|Planning a first consultation
`.trim().split('\n');
module.exports=n=>{let i=n-35,[name,label,palette,title,body,media,frame,areas,tracks,variants,guide]=rows[i].split('|');
const [brand,accent,pop]=palette.split(' ').map(f=>'#'+f),[photo,doc,room]=media.split(' ').map(Number), [about,service,notes,contact]=[...variants].map(Number), gender=Math.floor(i/5)%2?'female':'male';
return {name,label,title,body,frame,areas,tracks,guide,brand,accent,pop,photo,doc,room,about,service,notes,contact,gender,n,i,slug:'microsite-homeopathy-'+n+'-'+gender}}

