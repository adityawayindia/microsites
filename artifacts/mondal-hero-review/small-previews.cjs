let sharp=require('sharp');for(let i of process.argv.slice(2))sharp(__dirname+'/'+i+'.jpg').resize(850,null,{withoutEnlargement:true}).jpeg().toFile(__dirname+'/sm-'+i+'.jpg')
