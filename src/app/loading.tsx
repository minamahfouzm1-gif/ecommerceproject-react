
import { ClipLoader } from "react-spinners";


export default function Loading() {
  return <>
      <div className="h-screen flex items-center justify-center">
              <ClipLoader color="#14e184" size={70} speedMultiplier={1.75} />
              <span className="text-green-700 text-3xl">...Loading Fresh Cart</span>
      </div>
    </>

}
