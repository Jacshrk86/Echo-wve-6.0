import React, { useEffect } from 'react';

const AdBanner: React.FC = () => {
  useEffect(() => {
    // This effect will run once after the component mounts.
    try {
      // The `adsbygoogle` object is from the AdSense script in index.html.
      // Pushing an empty object requests an ad for the ad unit.
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch (e) {
      console.error("Could not initialize Google AdSense:", e);
    }
  }, []);

  return (
    <div className="my-8 flex justify-center">
      <div className="w-full text-center p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Advertisement</p>
          {/* 
            This is the ad unit. It will be filled by Google AdSense.
            The ad-slot is a placeholder. For ads to appear, you must replace it 
            with your own ad unit ID from your AdSense account.
          */}
          <ins className="adsbygoogle"
              style={{ display: 'block' }}
              data-ad-client="ca-pub-8819756573702647"
              data-ad-slot="1234567890" // IMPORTANT: Replace with your ad slot ID.
              data-ad-format="auto"
              data-full-width-responsive="true"></ins>
      </div>
    </div>
  );
};

export default AdBanner;
