import React from "react";
import * as Dialog from "@radix-ui/react-dialog";

export default function GetInfo() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button className="px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600">
            Open Dialog
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-25" />
          <Dialog.Content className="fixed top-1/2 left-1/2 w-full max-w-md transform -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg focus:outline-none">
            <Dialog.Close asChild>
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                aria-label="Close"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </Dialog.Close>
            <Dialog.Title className="text-lg font-semibold text-gray-900">
              Dialog Title
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-gray-500">
              This is a dialog using shadcn and Radix UI. You can customize its
              content and style as needed.
            </Dialog.Description>
            <div className="mt-4 flex justify-end space-x-2">
              <Dialog.Close asChild>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded hover:bg-gray-300">
                  Cancel
                </button>
              </Dialog.Close>
              <Dialog.Close asChild>
                <button className="px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600">
                  Confirm
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
