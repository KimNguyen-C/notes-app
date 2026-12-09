function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-96 gap-2">
            <h2 className="text-xl font-semibold text-gray-600">
                Select a note or create a new one
            </h2>
            <p className="text-sm text-gray-400">
                Your notes will appear here.
            </p>
        </div>
    );
}

export default Home;