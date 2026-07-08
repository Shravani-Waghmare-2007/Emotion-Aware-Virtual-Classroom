// const VideoSection = () => {
//   return (
//     <div className="flex-1 m-5 bg-black rounded-2xl relative shadow-2xl overflow-hidden">

//       {/* Center Text */}
//       <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-lg">
//         Camera is Off
//       </div>

//       {/* Bottom Left Name Overlay */}
//       <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-lg text-sm">
//         Teacher
//       </div>

//     </div>
//   );
// };

// export default VideoSection;

const VideoSection = () => {
  return (
    <div className="flex-1 m-5 bg-black rounded-2xl relative shadow-2xl overflow-hidden">

      {/* Teacher Name Overlay */}
      <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-lg text-sm">
        Teacher
      </div>

    </div>
  );
};

export default VideoSection;
