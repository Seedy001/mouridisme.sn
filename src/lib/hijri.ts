export const HIJRI_MONTHS = [
    'Muharram', 'Safar', 'Rabi\' al-Awwal', 'Rabi\' al-Thani',
    'Jumada al-Ula', 'Jumada al-Thania', 'Rajab', 'Sha\'ban',
    'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
];

export const HIJRI_MONTHS_FR = [
    'Mouharram', 'Safar', 'Rabi-1', 'Rabi-2',
    'Djoumada-1', 'Djoumada-2', 'Radjab', 'Châbane',
    'Ramadan', 'Chawwal', 'Dou-Qi\'dah', 'Dou-Hijjah'
];

// Normalize Hijri date from common variation to simple object
export function getHijriDate(date: Date = new Date()) {
    const formatter = new Intl.DateTimeFormat('fr-TN-u-ca-islamic-umalqura', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
    });

    const parts = formatter.formatToParts(date);
    const day = parseInt(parts.find(p => p.type === 'day')?.value || '1');
    const month = parseInt(parts.find(p => p.type === 'month')?.value || '1');
    const year = parseInt(parts.find(p => p.type === 'year')?.value || '1446');

    return { day, month, year };
}

export function getGregorianDate(hijriYear: number, hijriMonth: number, hijriDay: number): Date {
    // Approximate conversion - Start searching from today
    // This is a reliable enough method for "Upcoming Events" UI
    let d = new Date();
    // Look ahead up to 400 days to find the matching hijri date (increased from 360 to ensure full coverage)
    for (let i = 0; i < 400; i++) {
        const h = getHijriDate(d);
        // Check exact match (Month + Day)
        // We ignore year initially to find the *next* occurrence, 
        // but typically we pass the target Hijri year to be precise.
        if (h.day === hijriDay && h.month === hijriMonth && h.year === hijriYear) {
            return new Date(d); // Return a copy
        }
        d.setDate(d.getDate() + 1);
    }
    // Fallback if not found in range (should not happen if year is correct)
    return new Date();
}

// Find the Gregorian date for the 1st of a given Hijri month/year
export function getHijriMonthStart(hijriYear: number, hijriMonth: number): Date {
    // Start searching from an estimated date
    // 1 Hijri year is approx 354.36 days
    // Base: 1 Muharram 1446 was approx July 7, 2024

    // We start search from today and move to the target year
    let d = new Date();
    let currentH = getHijriDate(d);

    // Coarse adjustment for year (approx 354 days)
    while (currentH.year < hijriYear) {
        d.setDate(d.getDate() + 354);
        currentH = getHijriDate(d);
    }
    while (currentH.year > hijriYear) {
        d.setDate(d.getDate() - 354);
        currentH = getHijriDate(d);
    }

    // Coarse adjustment for month (approx 29 days)
    while (currentH.month < hijriMonth) {
        d.setDate(d.getDate() + 29);
        currentH = getHijriDate(d);
    }
    while (currentH.month > hijriMonth) {
        d.setDate(d.getDate() - 29);
        currentH = getHijriDate(d);
    }

    // Fine tune to find Day 1
    // Backtrack until previous month, then forward 1
    // Limit iterations to avoid infinite loop in edge cases
    let safety = 0;
    while (getHijriDate(d).month === hijriMonth && safety < 32) {
        d.setDate(d.getDate() - 1);
        safety++;
    }
    d.setDate(d.getDate() + 1);

    // Double check we are on Day 1 of target month
    // If we overshoot/undershoot, just return accurate 'd' which corresponds to Hijri date
    return d;
}

export function getHijriMonthGrid(hijriYear: number, hijriMonth: number) {
    const startDate = getHijriMonthStart(hijriYear, hijriMonth);
    const days = [];

    let current = new Date(startDate);
    let i = 0;
    // Hijri month is max 30 days
    while (i < 30) {
        const hDate = getHijriDate(current);
        if (hDate.month !== hijriMonth) break;

        days.push({
            hijri: hDate,
            gregorian: new Date(current),
            dateString: current.toLocaleDateString('fr-SN', { weekday: 'long', day: 'numeric', month: 'long' })
        });

        current.setDate(current.getDate() + 1);
        i++;
    }

    return days;
}
