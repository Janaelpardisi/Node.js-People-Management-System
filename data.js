const fs = require("fs")

const addperson = (id , fname , lname , city , age)=>{
    const allData = loadInfo()

    const duplicatedData = allData.filter((obj) =>{
       return  obj.id === id 
    })

    // if not fount any duplicated data with id that means we can add this item to our data base
    if (duplicatedData.length == 0  ){

    allData.push({
      id : id,
      fname : fname,
      lname : lname,
      city : city,
      age : age
    })
    savealldata(allData)
   }else{
    console.log("ERROR DUPLICATED DATA")
   }
}


////////////// Transform data from json to object /////////////

const loadInfo = () => {
    try{
        const dataJson = fs.readFileSync("data11.json").toString()
        return JSON.parse(dataJson)
    }
    catch {
        return []
    }
}


////////////// Transform data from object to json /////////////

const savealldata = (allData) => {
    const saveallDataJson = JSON.stringify(allData)
    fs.writeFileSync("data11.json" , saveallDataJson)
}


////////////////////// delete data //////////////

const deleteData = (id) => {
    const allData = loadInfo()
    const delete_by_id = allData.filter((obj) => {
        return obj.id !== id
    })
    savealldata(delete_by_id)
}



////////////////////// Read data /////////////////////

const readData = (id) => {
    const allData = loadInfo()
    const read_by_id = allData.filter((obj) => {
        return obj.id === id
    })
    if (read_by_id){
        console.log(read_by_id)
    }else{
        console.log("Data not found")
    }
}



/////////////// list of each person with fname and lname and city //////////////

const listData = () => {
    const allData = loadInfo()
    allData.forEach((obj) => {
        console.log(obj.fname , obj.lname , obj.city)
    })
}

module.exports = {
    addperson,
    deleteData,
    readData,
    listData
}
