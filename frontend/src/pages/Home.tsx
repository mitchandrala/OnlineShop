import { useSelector } from "react-redux";
import type { RootState} from "../Type/types";

const Home = () => {
  const {user} = useSelector((state: RootState)=> state.auth);
  return (
    <div className=" h-140 bg-[#F3F4F6]">
        <div className="text-2xl pt-10 text-center">Welcome, {user?.name}</div>
        
    </div>
  )
}

export default Home





