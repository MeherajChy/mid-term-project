document.addEventListener('DOMContentLoaded', () => {
    const decInput = document.getElementById('decimal-input');
    const binInput = document.getElementById('binary-input');
    const hexInput = document.getElementById('hex-input');

    const decError = document.getElementById('dec-error');
    const binError = document.getElementById('bin-error');
    const hexError = document.getElementById('hex-error');

    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');

    let toastTimeout;

    // Validation Regexes
    const isDecimal = (value) => /^[0-9]+$/.test(value);
    const isBinary = (value) => /^[01]+$/.test(value);
    const isHex = (value) => /^[0-9A-Fa-f]+$/.test(value);

    // Error handling
    function showError(inputElement, errorElement, show) {
        if (show) {
            inputElement.classList.add('error');
            errorElement.classList.add('visible');
        } else {
            inputElement.classList.remove('error');
            errorElement.classList.remove('visible');
        }
    }

    // Clear all inputs and errors
    function clearAll() {
        decInput.value = '';
        binInput.value = '';
        hexInput.value = '';
        
        showError(decInput, decError, false);
        showError(binInput, binError, false);
        showError(hexInput, hexError, false);
    }

    // Convert from Decimal
    decInput.addEventListener('input', (e) => {
        let value = e.target.value.trim();
        
        if (value === '') {
            clearAll();
            return;
        }

        if (isDecimal(value)) {
            showError(decInput, decError, false);
            
            // Perform conversion using BigInt to handle large numbers
            try {
                let decValue = BigInt(value);
                binInput.value = decValue.toString(2);
                hexInput.value = decValue.toString(16).toUpperCase();
                
                showError(binInput, binError, false);
                showError(hexInput, hexError, false);
            } catch (err) {
                showError(decInput, decError, true);
            }
        } else {
            showError(decInput, decError, true);
            binInput.value = '';
            hexInput.value = '';
        }
    });

    // Convert from Binary
    binInput.addEventListener('input', (e) => {
        let value = e.target.value.trim();
        
        if (value === '') {
            clearAll();
            return;
        }

        if (isBinary(value)) {
            showError(binInput, binError, false);
            
            try {
                let decValue = BigInt('0b' + value);
                decInput.value = decValue.toString(10);
                hexInput.value = decValue.toString(16).toUpperCase();
                
                showError(decInput, decError, false);
                showError(hexInput, hexError, false);
            } catch (err) {
                showError(binInput, binError, true);
            }
        } else {
            showError(binInput, binError, true);
            decInput.value = '';
            hexInput.value = '';
        }
    });

    // Convert from Hexadecimal
    hexInput.addEventListener('input', (e) => {
        let value = e.target.value.trim();
        
        if (value === '') {
            clearAll();
            return;
        }

        if (isHex(value)) {
            showError(hexInput, hexError, false);
            
            try {
                let decValue = BigInt('0x' + value);
                decInput.value = decValue.toString(10);
                binInput.value = decValue.toString(2);
                
                showError(decInput, decError, false);
                showError(binInput, binError, false);
            } catch (err) {
                showError(hexInput, hexError, true);
            }
        } else {
            showError(hexInput, hexError, true);
            decInput.value = '';
            binInput.value = '';
        }
    });

    // Copy to clipboard functionality
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const targetInput = document.getElementById(targetId);
            
            if (targetInput.value.trim() !== '' && !targetInput.classList.contains('error')) {
                navigator.clipboard.writeText(targetInput.value).then(() => {
                    showToast();
                    
                    // Add active state to button
                    btn.innerHTML = '<i class="fa-solid fa-check" style="color: var(--bin-color);"></i>';
                    setTimeout(() => {
                        btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            } else {
                // Shake effect for empty/invalid copy attempt
                targetInput.parentElement.animate([
                    { transform: 'translateX(0)' },
                    { transform: 'translateX(-5px)' },
                    { transform: 'translateX(5px)' },
                    { transform: 'translateX(-5px)' },
                    { transform: 'translateX(5px)' },
                    { transform: 'translateX(0)' }
                ], {
                    duration: 400,
                    easing: 'ease-in-out'
                });
            }
        });
    });

    // Show toast notification
    function showToast() {
        if (toastTimeout) {
            clearTimeout(toastTimeout);
        }
        
        toast.classList.add('show');
        
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
});
