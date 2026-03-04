// "use client"

// import { Button } from "@/components/ui/button"
// import { useRouter } from "next/navigation"
// import { useEffect } from "react"
// import { AlertCircle, RotateCw, Home } from "lucide-react"

// interface ErrorPageProps {
//     error: Error & { digest?: string }
//     reset: () => void
// }

// export default function ErrorPage({ error, reset }: ErrorPageProps) {
//     const router = useRouter()

//     useEffect(() => {
//         console.error(error)
//     }, [error])

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary/5 flex items-center justify-center p-4">
//             <div className="max-w-2xl w-full bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-gray-100">
//                 <div className="p-8 md:p-12">
//                     <div className="flex flex-col items-center text-center">
//                         <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
//                             <AlertCircle className="h-12 w-12 text-red-500 stroke-[1.5]" />
//                         </div>

//                         <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
//                             Something went wrong!
//                         </h1>

//                         <p className="text-lg text-gray-600 mb-8 max-w-md">
//                             We encountered an unexpected error. Our team has been notified.
//                         </p>

//                         <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
//                             <Button
//                                 onClick={() => reset()}
//                                 className="gap-2 bg-primary hover:bg-primary/90"
//                             >
//                                 <RotateCw className="h-4 w-4" />
//                                 Try Again
//                             </Button>

//                             <Button
//                                 onClick={() => router.push("/")}
//                                 variant="outline"
//                                 className="gap-2 border-primary text-primary hover:bg-primary/10"
//                             >
//                                 <Home className="h-4 w-4" />
//                                 Go Home
//                             </Button>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="bg-gray-50 px-8 py-6 text-center">
//                     <p className="text-sm text-gray-500">
//                         Error code: {error.digest || "UNKNOWN_ERROR"}
//                     </p>
//                 </div>
//             </div>
//         </div>
//     )
// }
// frontend/src/app/error.jsx

// 'use client';

// import { Button } from "@/components/ui/button";
// import { AlertTriangle, RefreshCw, Home, ArrowLeft } from "lucide-react";
// import Link from "next/link";
// import { useEffect } from "react";

// export default function Error({
    
//   error,
//   reset,
// }) {
//   useEffect(() => {
//     // Log the error to an error reporting service
//     console.error('Application error:', error);
//   }, [error]);

//   return (
//     <div className="min-h-screen bg-linear-to-br from-gray-50 to-red-500/5 flex items-center justify-center p-4">
//       <div className="max-w-2xl w-full bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-gray-100">
//         <div className="p-8 md:p-12">
//           <div className="flex flex-col items-center text-center">
//             {/* Error Icon with Animation */}
//             <div className="relative mb-6">
//               <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
//                 <AlertTriangle className="h-10 w-10 text-red-500 stroke-[1.5] animate-bounce" />
//               </div>
//               <div className="absolute -top-1 -right-1">
//                 <span className="flex h-5 w-5">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
//                   <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-xs text-white flex items-center justify-center font-bold">
//                     !
//                   </span>
//                 </span>
//               </div>
//             </div>
            
//             {/* Error Title */}
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
//               Something went wrong!
//             </h1>
            
//             {/* Error Message */}
//             <p className="text-lg text-gray-600 mb-4 max-w-md">
//               {error?.message || "An unexpected error occurred. Our team has been notified."}
//             </p>

//             {/* Technical Details (hidden in production) */}
//             {process.env.NODE_ENV === 'development' && (
//               <div className="mb-6 p-4 bg-gray-100 rounded-lg text-left w-full max-w-md">
//                 <p className="text-xs font-mono text-gray-700 break-all">
//                   {error?.stack || 'No stack trace available'}
//                 </p>
//               </div>
//             )}
            
//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
//               <Button 
//                 onClick={reset}
//                 className="gap-2 bg-red-500 hover:bg-red-600 flex-1"
//               >
//                 <RefreshCw className="h-4 w-4" />
//                 Try Again
//               </Button>
              
//               <Button asChild variant="outline" className="gap-2 border-red-500 text-red-500 hover:bg-red-50 flex-1">
//                 <Link href="/">
//                   <Home className="h-4 w-4" />
//                   Go Home
//                 </Link>
//               </Button>
//             </div>

//             {/* Back Button */}
//             <Button
//               variant="link"
//               onClick={() => window.history.back()}
//               className="mt-4 gap-2 text-gray-500 hover:text-gray-700"
//             >
//               <ArrowLeft className="h-4 w-4" />
//               Go Back
//             </Button>
//           </div>
//         </div>
        
//         {/* Footer */}
//         <div className="bg-gray-50 px-8 py-6 text-center border-t border-gray-100">
//           <p className="text-sm text-gray-500">
//             Error code: {error?.digest || '500_INTERNAL_ERROR'}
//           </p>
//           <p className="text-xs text-gray-400 mt-1">
//             If this problem persists, please contact support
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// frontend/src/app/error.jsx
'use client';

import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
export default function Error({ error, reset }) {
  useEffect(() => {
    // Log error to monitoring service
    console.error('Application error:', {
      message: error.message,
      digest: error.digest,
      name: error.name,
      stack: error.stack
    });
  }, [error]);

  // Determine if error is retryable
  const isRetryable = !error.message?.includes('not found') && 
                      !error.message?.includes('unauthorized');

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-red-500/5 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8 md:p-12">
          <div className="flex flex-col items-center text-center">
            {/* Error Icon with Animation */}
            <div className="relative mb-6">
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-12 w-12 text-red-500 stroke-[1.5] animate-bounce" />
              </div>
              <div className="absolute -top-1 -right-1">
                <span className="flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-xs text-white flex items-center justify-center font-bold">
                    !
                  </span>
                </span>
              </div>
            </div>
            
            {/* Error Title */}
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
              Something went wrong!
            </h1>
            
            {/* Error Message */}
            <p className="text-lg text-gray-600 mb-4 max-w-md">
              {error?.message || "An unexpected error occurred. Our team has been notified."}
            </p>

            {/* Technical Details (development only) */}
            {process.env.NODE_ENV === 'development' && error?.stack && (
              <div className="mb-6 p-4 bg-gray-100 rounded-lg text-left w-full max-w-md overflow-auto max-h-48">
                <p className="text-xs font-mono text-gray-700 whitespace-pre-wrap">
                  {error.stack}
                </p>
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              {isRetryable && (
                <Button 
                  onClick={reset}
                  className="gap-2 bg-red-500 hover:bg-red-600 flex-1"
                >
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </Button>
              )}
              
              <Button 
                asChild 
                variant={isRetryable ? "outline" : "default"}
                className={isRetryable 
                  ? "gap-2 border-red-500 text-red-500 hover:bg-red-50 flex-1"
                  : "gap-2 bg-red-500 hover:bg-red-600 flex-1"
                }
              >
                <Link href="/">
                  <Home className="h-4 w-4" />
                  Go Home
                </Link>
              </Button>
            </div>

            {/* Back Button */}
            <Button
              variant="link"
              onClick={() => window.history.back()}
              className="mt-4 gap-2 text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
          </div>
        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 px-8 py-6 text-center border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Error code: {error?.digest || '500_INTERNAL_ERROR'}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            If this problem persists, please contact support
          </p>
        </div>
      </div>
    </div>
  );
}