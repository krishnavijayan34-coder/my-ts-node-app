interface User {
    id:number;
    name:string;
    email:string;
}
type Flags<T>={
    [K in keyof T]:boolean;
};
type UserFlags=Flags<User>
const userFlags:UserFlags={
    id:true,
    name:false,
    email:true
};
console.log(userFlags);
export {};