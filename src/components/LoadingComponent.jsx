export const LoadingComponent = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-4 border-gray-200 border-t-green-600"></div>
      <span className="ml-4 text-lg">Chargement...</span>
    </div>
  );
};
