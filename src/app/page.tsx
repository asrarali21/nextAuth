import { getServerSession } from "next-auth";
import Link from "next/link";


export default function Home() {

  const session = getServerSession()

  console.log(session)
  return (
 <div>

  hi there
 </div>
  );
}
