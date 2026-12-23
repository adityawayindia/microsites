let sharp=require('sharp');for(let i of [0,1])sharp(__dirname+'/instrument'+i+'.jpg').resize(395,420,{fit:'inside'}).jpeg().toFile(__dirname+'/preview'+i+'.jpg')
