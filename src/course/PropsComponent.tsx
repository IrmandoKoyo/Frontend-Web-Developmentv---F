type Props = {
  name: string;
  age: number;
  isStudent: boolean; 
}

const PropsComponent = ({name, age, isStudent}: Props) => {
  return (
    <>
    <h1>Hello my name is {name}, 
        my age is {age}, 
        am I a student? {isStudent ? "Yes" : "No"}</h1>
    
    </>

    )

}

export default PropsComponent