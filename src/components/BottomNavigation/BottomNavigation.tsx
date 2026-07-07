import {
    Calendar,
    Map,
    Star,
    MapPin,
    Settings
} from "lucide-react";

export default function BottomNavigation() {

    const items = [
        {icon: Map, label:"Map"},
        {icon: Calendar, label:"Schedule"},
        {icon: Star, label:"Favorites"},
        {icon: MapPin, label:"Near Me"},
        {icon: Settings, label:"More"}
    ];

    return (

        <nav className="border-t border-slate-800 bg-slate-900">

            <div className="grid grid-cols-5">

                {items.map(({icon:Icon,label})=>(

                    <button
                        key={label}
                        className="flex flex-col items-center gap-1 py-3 text-slate-400 hover:bg-slate-800 hover:text-white transition"
                    >

                        <Icon size={20}/>

                        <span className="text-xs">
                            {label}
                        </span>

                    </button>

                ))}

            </div>

        </nav>

    );

}