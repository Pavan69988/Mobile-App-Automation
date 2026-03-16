export type Credentials = {
    mobile: string;
    password: string;
};

export const REGIONAL_CREDENTIALS: Record<string, Credentials> = {
    MW: {
        mobile: '964079720', // Default from original test
        password: '12345'
    },
    TZ: {
        mobile: '776578765', // Placeholder
        password: '12345'
    },
    GH: {
        mobile: '123456788', // Placeholder
        password: '12345'
    },
    BW: {
        mobile: '55555551', // Placeholder
        password: '55474892'
    },
    MZ: {
        mobile: '222262222', // Placeholder
        password: '12345'
    },
    ZM: {
        mobile: '830269632', // Placeholder
        password: '12345'
    },
    ZA: {
        mobile: '830099887', // Placeholder
        password: '12345'
    }
};

export const getCredentialsForRegion = (region: string): Credentials => {
    return REGIONAL_CREDENTIALS[region.toUpperCase()] || REGIONAL_CREDENTIALS['MW'];
};
