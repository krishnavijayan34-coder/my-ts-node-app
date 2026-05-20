interface User{
    id:number;
    name:string;
    email:string;
}
type PartialUser=Partial<User>;
const user : PartialUser={
    name:"Krishna"
};
console.log(user);
