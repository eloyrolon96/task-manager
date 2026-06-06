export default function ConfirmModal({ message, onConfirm, onCancel } : { message: string, onConfirm: () => void, onCancel: () => void }){

return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-slate-800 border border-slate-700 p-6 rounded-xl w-full max-w-sm">
            <h3 className="text-white font-semibold text-lg mb-3">Are you sure?</h3>
            <p className="text-slate-400 mb-6">{message}</p>
            <div className="flex gap-3 justify-end">
            <button
                onClick={onCancel}
                className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
                Cancel
            </button>
            <button
                onClick={onConfirm}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
                Delete
            </button>
            </div>
        </div>
    </div>
);

}