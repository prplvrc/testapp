import { MdSpaceDashboard } from "react-icons/md";

const DashboardPage = () => {
    return (
        <div className="px-12 pt-6">
            <div className="relative w-80% h-32 p-5 mt-6 rounded-md shadow-xl overflow-hidden text-white font-Poppins">
                <div className="absolute inset-0 bg-[url('/images/cvsubacoorcrop.jpg')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-green-900/50"></div>
                <div className="relative">
                    <h1 className="mt-4.5 ml-3 font-bold text-xl">Welcome to your Dashboard!</h1>
                    <h3 className="ml-3 text-sm">Dashboard - Manage your Upcoming Events!</h3>
                </div>
            </div>
            <div className="w-80% h-70 mt-6 font-Poppins rounded-lg shadow-xl bg-gray-150">
                <div className="h-10 p-2 rounded-tl-lg rounded-tr-lg flex items-center bg-gradient-to-r from-lime-600 to-green-950">
                    <MdSpaceDashboard className="h-6.5 w-6.5 text-white" />   
                    <h1 className="font-bold text-white mt-0.5">Dashboard</h1> 
                </div>
                <div>
                    <h1 className="font-medium ml-5 mt-5">Dashboard Overview</h1>
                    <h3 className="ml-5  text-xs text-gray-400">Manage events, participants and show your history.</h3>
                </div>
                <div className="px-2 py-5 flex flex-row items-center justify-center gap-10">
                    <div className="rounded-lg p-2 mb-4 w-80 bg-gray-100 h-30">
                        <h1>Event Management</h1>
                        <h3 className="text-xs text-gray-400 mb-3">Create and manage event</h3>
                        <a href="/event_management" className=" mt-4 py-3 px-4 bg-green-600 text-xs text-white rounded-lg flex flex-col items-center justify-center">Create and Manage Events</a>
                    </div>
                    <div className="rounded-lg p-2 mb-4 w-80 bg-gray-100 h-30">
                        <h1>Participant Management</h1>
                        <h3 className="text-xs text-gray-400 mb-3 ">Manage participants</h3>
                        <a href="/participant_management" className=" mt-4 py-3 px-4 bg-green-700 text-xs text-white rounded-lg flex flex-col items-center justify-center">Manage Participants</a>
                    </div>
                    <div className="rounded-lg p-2 mb-4 w-80 bg-gray-100 h-30">
                        <h1>Event History</h1>
                        <h3 className="text-xs text-gray-400 mb-3">View previous events</h3>
                        <a href="/event_history" className=" mt-4 py-3 px-4 bg-green-900 text-xs text-white rounded-lg flex flex-col items-center justify-center">Event History</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default DashboardPage;