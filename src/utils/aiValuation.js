export const estimatePrice = async (file) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate price between $15 and $150
            const price = (Math.random() * (150 - 15) + 15).toFixed(2);
            resolve(parseFloat(price));
        }, 2000);
    });
};

export const analyzeStyle = async (file) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const styles = ['Boho Chic', 'Vintage Grunge', 'Minimalist', 'Streetwear', 'Y2K'];
            resolve(styles[Math.floor(Math.random() * styles.length)]);
        }, 1500);
    });
}
