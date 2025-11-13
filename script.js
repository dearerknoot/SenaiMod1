 function sizeofAllStorage() {
            let size = 0;
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                const value = localStorage.getItem(key);
                // Usa uma codificação para estimar o tamanho em bytes UTF-8
                size += encodeURIComponent(key).length + encodeURIComponent(value).length;
            }
            return size; // Tamanho total em bytes
        }

        const tamanhoUsadoBytes = sizeofAllStorage();
        const tamanhoUsadoKB = (tamanhoUsadoBytes / 1024).toFixed(2);

        console.log(`Espaço usado no localStorage: ${tamanhoUsadoBytes} bytes (${tamanhoUsadoKB} KB)`);