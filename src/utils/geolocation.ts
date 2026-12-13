export interface DetectedAddress {
  formattedAddress: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  latitude: number;
  longitude: number;
}

/**
 * Reverse Geocoding with Google Maps API (if key available)
 * and automatic fallback to OpenStreetMap Nominatim (Free, no key needed)
 */
export async function reverseGeocode(lat: number, lng: number): Promise<DetectedAddress> {
  const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  // 1. If Google Maps API Key is provided, attempt Google Geocoding API
  if (googleApiKey && googleApiKey !== 'YOUR_GOOGLE_MAPS_API_KEY') {
    try {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${googleApiKey}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.status === 'OK' && data.results && data.results.length > 0) {
        const topResult = data.results[0];
        const components: any[] = topResult.address_components || [];

        let pincode = '';
        let city = '';
        let state = '';
        let country = 'India';
        let streetParts: string[] = [];

        for (const comp of components) {
          const types: string[] = comp.types || [];
          if (types.includes('postal_code')) {
            pincode = comp.long_name;
          } else if (types.includes('locality')) {
            city = comp.long_name;
          } else if (!city && types.includes('administrative_area_level_2')) {
            city = comp.long_name;
          } else if (types.includes('administrative_area_level_1')) {
            state = comp.long_name;
          } else if (types.includes('country')) {
            country = comp.long_name;
          } else if (
            types.includes('street_number') ||
            types.includes('route') ||
            types.includes('sublocality_level_1') ||
            types.includes('sublocality_level_2') ||
            types.includes('neighborhood')
          ) {
            streetParts.push(comp.long_name);
          }
        }

        const line1 = streetParts.length > 0 ? streetParts.join(', ') : topResult.formatted_address.split(',')[0];

        return {
          formattedAddress: topResult.formatted_address,
          line1: line1 || topResult.formatted_address,
          city: city || 'Jaipur',
          state: state || 'Rajasthan',
          pincode: pincode,
          country: country || 'India',
          latitude: lat,
          longitude: lng
        };
      }
    } catch (googleErr) {
      console.warn('Google Geocoding error, falling back to OSM:', googleErr);
    }
  }

  // 2. Fallback: OpenStreetMap Nominatim Reverse Geocoding (Free, no key required)
  try {
    const osmUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`;
    const res = await fetch(osmUrl, {
      headers: {
        'Accept-Language': 'en-IN,en;q=0.9',
        'User-Agent': 'BSNutri-App/1.0'
      }
    });
    const data = await res.json();

    if (data && data.address) {
      const a = data.address;
      const pincode = a.postcode || '';
      const city = a.city || a.town || a.village || a.district || a.state_district || a.county || '';
      const state = a.state || 'Rajasthan';
      const country = a.country || 'India';

      const streetPieces = [
        a.house_number,
        a.building,
        a.road,
        a.residential,
        a.suburb,
        a.neighbourhood
      ].filter(Boolean);

      const line1 = streetPieces.length > 0 ? streetPieces.join(', ') : (data.display_name?.split(',')[0] || '');

      return {
        formattedAddress: data.display_name || '',
        line1: line1 || data.display_name || '',
        city: city || 'Jaipur',
        state: state,
        pincode: pincode,
        country: country,
        latitude: lat,
        longitude: lng
      };
    }
  } catch (osmErr) {
    console.warn('OSM Geocoding error:', osmErr);
  }

  // 3. Graceful fallback if network is restricted
  return {
    formattedAddress: 'Current Location',
    line1: 'Near GPS Coordinates',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '',
    country: 'India',
    latitude: lat,
    longitude: lng
  };
}

/**
 * Request device GPS coordinates and reverse geocode to address
 */
export function getCurrentPositionAndAddress(): Promise<DetectedAddress> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          const address = await reverseGeocode(lat, lng);
          resolve(address);
        } catch (err: any) {
          reject(new Error(err.message || 'Failed to resolve location address.'));
        }
      },
      (error) => {
        let msg = 'Location access denied or unavailable.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Location permission was denied. Please allow location access in your browser settings.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'Location position is currently unavailable.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'Location request timed out. Please try again.';
        }
        reject(new Error(msg));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  });
}
