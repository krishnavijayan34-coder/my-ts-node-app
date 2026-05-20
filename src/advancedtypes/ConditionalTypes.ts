type IsString<T>=T extends string ? true:false;
type CheckName = IsString<string>;
type CheckAge = IsString<number>;

const nameCheck:CheckName=true;
const ageCheck:CheckAge=false;
console.log(nameCheck);
console.log(ageCheck);
