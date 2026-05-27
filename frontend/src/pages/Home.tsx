import { useAppSelector } from "../redux/hooks/hooks";

const Home = () => {
  const {user} = useAppSelector((state)=> state.auth);
  return (
    <div className=" h-140 bg-[#F3F4F6]">
        <div className="text-2xl pt-10 text-center">Welcome, {user?.name}</div>
        
    </div>
  )
}

export default Home





