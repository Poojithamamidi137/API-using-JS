/*   object Literal

var person1={
    firstName:"Pooji",
    lastName:"Seety",
    address:"Srikakulam",
    id:137,
}
    console.log(person1.firstName)*/



   
    /* new reference

    var mobile=new Object();
    mobile.mobileName="Vivo"
    mobile.mobilePrice="30,000"
    console.log(mobile)*/



    /*Constructor

    function mobile(mobileName,mobileModel,mobileProcessor,mobilePrice){
    this.mobileName=mobileName
    this.mobileModel=mobileModel
    this.mobileProcessor=mobileProcessor
    this.mobilePrice=mobilePrice
}
var m1=new mobile("Oneplus","13R","SP 8 gen 3",36000);
var m2=new mobile("Oneplus","13S","SP 8 elite 3",40000);
var m3=new mobile("Samsung","24","SP 8 gen 3",60000);

var allmobiles=[m1,m2,m3];
for (let a of allmobiles){
    for(let k in a){
        console.log(k+":"+a[k]);
    }
        console.log("-----------")
}*/



/*   constructor with condition

function mobile(mobileName,mobileModel,mobileProcessor,mobilePrice){
    this.mobileName=mobileName
    this.mobileModel=mobileModel
    this.mobileProcessor=mobileProcessor
    this.mobilePrice=mobilePrice
}
var m1=new mobile("Oneplus","13R","SP 8 gen 3",36000);
var m2=new mobile("Oneplus","13S","SP 8 elite 3",40000);
var m3=new mobile("Samsung","24","SP 8 gen 3",60000);

var allmobiles=[m1,m2,m3];
var newarr=allmobiles.filter((e)=>e.mobilePrice<40000);
console.log(newarr)*/




/*  Nested Objects  

var person1={
    firstName:"Pooji",
    lastName:"Seety",
    address:{
        city:"mumbai",
        pincode:"521132"
    }

}
console.log(person1.address.pincode);*/


  /*Shallow Copy

var person1={
    firstName:"Pooji",
    lastName:"Seety",
    address:{
        city:"mumbai",
        pincode:"521132"
    }

}
console.log(person1)
var ps={...person1};
ps.address.city="Japan"
console.log(ps.address.city)
console.log(person1.address.city)*/



/*  JSON .Stringify

var person1={
    firstName:"Pooji",
    lastName:"Seety",
    address:{
        city:"mumbai",
        pincode:"521132"
    }

}
var ps=JSON.stringify(person1)
console.log(ps)*/

/*  Deep Copy

var person1={
    firstName:"Pooji",
    lastName:"Seety",
    address:{
        city:"mumbai",
        pincode:"521132"
    }

}
var ps=JSON.parse(JSON.stringify(person1))
ps.address.city="JAPAN"
console.log(person1)*/


/*    Objects Methods

    var person1={
    firstName:"Pooji",
    lastName:" Seety",
    address:{
        city:"mumbai",
        pincode:"521132"
    },


fullName:function(){
    return this.firstName+this.lastName;

}
}
console.log(person1.fullName())*/


/*  Call
    
    var person1={
    firstName:"Pooji",
    lastName:"Setty",
    fullName:function(city){
        return this.firstName+this.lastName+" from"+city;
    }
}
var person2={
    firstName:" Pawan",
    lastName:" Kalyan"
}
console.log(person1.fullName.call(person2," JAPAN"))*/



/*  apply

    var person1={
    firstName:"Pooji",
    lastName:"Setty",
    fullName:function(city,pincode){
        return this.firstName+this.lastName+" from"+city+ " and "+pincode;
    }
}
var person2={
    firstName:" Pawan",
    lastName:" Kalyan"
}
console.log(person1.fullName.apply(person2,[" JAPAN",521132]));*/



/*  bind
 var person1={
    firstName:"Pooji",
    lastName:"Setty",
    fullName:function(city,pincode){
        return this.firstName+this.lastName+" from"+city+ " and "+pincode;
    }
}
var person2={
    firstName:" Pawan",
    lastName:" Kalyan"
}
var  result=person1.fullName.bind(person2," mumbai","521132")
console.log(result())*/













