const fs = require("fs")

const yargs = require("yargs/yargs")(process.argv.slice(2))
const data = require("./data.js")

yargs.command ({
    command : "add",
    describe : "to add an item",
    builder : {
        fname : {
            describe :"this is the first name desc in add command",
            demandOption : true ,
            type : "string"
        },
        lname : {
            describe :"this is the last name desc in add command",
            demandOption : true ,
            type : "string"
        }
    },
    handler : (x) => {
        data.addperson(x.id , x.fname , x.lname , x.city , x.age)
    }
})


yargs.command ({
    command : "delete",
    describe : "to delete an item",
    builder : {
        id : {
            describe :"this is the id desc in delete command",
            demandOption : true ,
            type : "number"
        }
    },
    handler : (x) => {
        data.deleteData(x.id)
    }
})


yargs.command ({
    command : "read",
    describe : "to read an item",
    builder : {
        id : {
            describe :"this is the id desc in read command",
            demandOption : true ,
            type : "number"
        }
    },
    handler : (x) => {
        data.readData(x.id)
    }
})


yargs.command ({
    command : "list",
    describe : "to list all items",
    handler : () => {
        data.listData()
    }
})

yargs.parse()