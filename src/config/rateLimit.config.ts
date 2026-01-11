// Base whitelist for all environments
const baseWhitelist: string[] = [
    '103.215.158.90',
    // Add your whitelisted IPs here
    // Example: '192.168.1.100',
    // Example: '10.0.0.0/8', // All private network IPs
];

// Add localhost IPs only in development
const localhostIps: string[] =
    process.env.NODE_ENV === 'local'
        ? ['127.0.0.1', '::1'] // Localhost (IPv4 and IPv6)
        : [];

export const rateLimitWhitelist: string[] = [...localhostIps, ...baseWhitelist];

export const getClientIp = (req: {
    headers: Record<string, string>;
    connection: {
        remoteAddress: string;
    };
    socket: {
        remoteAddress: string;
    };
    ip: string;
}): string => {
    return (
        (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
        (req.headers['x-real-ip'] as string) ||
        req.connection?.remoteAddress ||
        req.socket?.remoteAddress ||
        req.ip ||
        'unknown'
    );
};

const isIpInCidr = (ip: string, cidr: string): boolean => {
    if (!cidr.includes('/')) {
        return ip === cidr;
    }

    const [network, prefixLength] = cidr.split('/');
    const prefix = parseInt(prefixLength, 10);

    // Validate prefix length
    if (isNaN(prefix) || prefix < 0 || prefix > 32) {
        return false;
    }

    // Convert IPv4 to number
    const ipToNumber = (ipAddr: string): number | null => {
        const parts = ipAddr.split('.');
        if (parts.length !== 4) {
            return null;
        }

        try {
            return (
                parts.reduce((acc, octet) => {
                    const num = parseInt(octet, 10);
                    if (isNaN(num) || num < 0 || num > 255) {
                        throw new Error('Invalid octet');
                    }
                    return (acc << 8) + num;
                }, 0) >>> 0
            );
        } catch {
            return null;
        }
    };

    const networkNum = ipToNumber(network);
    const ipNum = ipToNumber(ip);

    if (networkNum === null || ipNum === null) {
        return false;
    }

    const mask = ~(2 ** (32 - prefix) - 1);
    return (networkNum & mask) === (ipNum & mask);
};

/**
 * Check if an IP address is in the whitelist
 */
export const isIpWhitelisted = (ip: string): boolean => {
    const cleanIp = ip.replace(/^::ffff:/, '');

    return rateLimitWhitelist.some(whitelistedIp => {
        if (whitelistedIp.includes('/')) {
            // CIDR notation
            return isIpInCidr(cleanIp, whitelistedIp);
        }
        // Exact match
        return cleanIp === whitelistedIp || ip === whitelistedIp;
    });
};
