function xssTestController(req,res) {
const queryData=req.query.person
console.log(typeof queryData)
console.log(queryData)
if(queryData)
{
    res.send(queryData)
}
else{
//something to do 
}
}

export default xssTestController