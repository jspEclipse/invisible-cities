import { data } from '../data'
import Textbox from '../textbox'
 
export default async function Page({ params }) {
    const page = (await params).cities

    return (
    <div className="flex flex-col min-h-screen p-5">
      <div className="flex flex-col grow items-center justify-center">
       <div className="text-3xl">
          Cities and {page}
        </div>
        <div>
            ---------------------------------
        </div>
        {data.filter((item) => item.type == page).map((v, i) => 
            <div key={i}>{v.city}</div>
        )}
        <div>Home</div>
      </div>
      <Textbox/>
    </div>

    );
}