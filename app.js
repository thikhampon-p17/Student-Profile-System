const { createApp } = Vue

createApp({

data(){

return{

student:{},
subjects:[],

showEdit:false,
showAdd:false,
showEditSubject:false,

newSubject:{
code:"",
name:"",
credit:0,
grade:"A"
},

editSubjectData:null

}

},

mounted(){

this.getStudent()
this.getSubjects()

},


computed:{

// จำนวนวิชา
totalSubjects(){
return this.subjects.length
},

// คำนวณ GPA
gpa(){

const gradeMap={
"A":4,
"B+":3.5,
"B":3,
"C+":2.5,
"C":2,
"D+":1.5,
"D":1,
"F":0
}

let totalScore=0
let totalCredit=0

this.subjects.forEach(s=>{

if(s.grade === "W" || s.grade === "I") return
let gradePoint = gradeMap[s.grade] || 0

totalScore += gradePoint * s.credit
totalCredit += s.credit

})

if(totalCredit===0) return "0.00"

return (totalScore/totalCredit).toFixed(2)



},
totalCredits(){
let total = 0

this.subjects.forEach(s=>{

if(s.grade === "W" || s.grade === "I") return

total += s.credit
})

return total
}

},


methods:{

// โหลดข้อมูลนิสิต
getStudent(){

axios.get("http://localhost:3000/student")

.then(res=>{
this.student=res.data
})

},

// โหลดวิชา
getSubjects(){

axios.get("http://localhost:3000/subjects")

.then(res=>{
this.subjects=res.data
})

},

// แก้ไขข้อมูลนิสิต
updateStudent(){

axios.put("http://localhost:3000/student",this.student)

.then(()=>{
alert("บันทึกข้อมูลเรียบร้อย")
this.showEdit=false
})

},

// ✅ ยกเลิกแก้ไขนิสิต
cancelEdit(){
this.getStudent()
this.showEdit=false
},


// เพิ่มวิชา
addSubject(){

axios.post("http://localhost:3000/subjects",this.newSubject)

.then(()=>{

this.getSubjects()

this.newSubject={
code:"",
name:"",
credit:0,
grade:"A"
}

this.showAdd=false

})

},

// ✅ ยกเลิกเพิ่มวิชา
cancelAdd(){
this.showAdd=false
this.newSubject={
code:"",
name:"",
credit:0,
grade:"A"
}
},

// ลบวิชา
deleteSubject(id){

if(confirm("ต้องการลบวิชานี้หรือไม่")){

axios.delete("http://localhost:3000/subjects/"+id)

.then(()=>{
this.getSubjects()
})

}

},

// เตรียมแก้ไขวิชา
editSubject(subject){

this.editSubjectData={...subject}
this.showEditSubject=true

},

// อัปเดตวิชา
updateSubject(){

axios.put(
"http://localhost:3000/subjects/"+this.editSubjectData.id,
this.editSubjectData
)

.then(()=>{
this.getSubjects()
this.showEditSubject=false
})

},

// ✅ ยกเลิกแก้ไขวิชา
cancelEditSubject(){
this.showEditSubject=false
this.editSubjectData=null
}

}

}).mount("#app")