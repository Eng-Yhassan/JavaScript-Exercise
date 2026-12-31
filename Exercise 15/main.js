

const Students = [
    {name: "Yahye Hassan", id:"Cs0121118", BrithDate:"2005-05-14"},
    {name: "Mohamed Hassan", id:"Cs0121119", BrithDate:"2001-09-10"},
    {name: "Abdi Ali", id:"Cs0121120", BrithDate:"2002-02-24"}
]



for(const key in Students) {
    console.log("Index:===============================================================", key);
    console.log("Name: " + Students[key].name)
    console.log("ID: "+ Students[key].id)
    console.log("BrithDate: "+ Students[key].BrithDate)
}