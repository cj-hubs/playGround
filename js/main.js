function openCarFeatures(carType) {
    window.location.href = 'car-features.html?type=' + encodeURIComponent(carType);
}

(function () {
    var form = document.getElementById('bookingForm');
    if (!form) return;

    var statusEl = document.getElementById('bookingStatus');
    var output = document.getElementById('bookingOutput');
    var messageBox = document.getElementById('bookingMessage');
    var waButton = document.getElementById('whatsappBooking');

    // Travel date cannot be in the past
    var dateInput = form.querySelector('input[name="date"]');
    if (dateInput) {
        var now = new Date();
        var local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
        dateInput.min = local.toISOString().split('T')[0];
    }

    function buildMessage() {
        var data = new FormData(form);
        var fields = [
            ['Booking Enquiry - JKM Tours & Travels', ''],
            ['Name', data.get('name')],
            ['Customer Phone', data.get('phone')],
            ['Pickup', data.get('pickup')],
            ['Destination', data.get('destination')],
            ['Travel Date', data.get('date')],
            ['Pickup Time', data.get('time')],
            ['Vehicle Category', data.get('vehicle')],
            ['Trip Type', data.get('trip')],
            ['Passengers', data.get('passengers')],
            ['Additional Requirements', data.get('notes') || 'None']
        ];
        return {
            data: data,
            text: fields.map(function (f) { return f[1] ? f[0] + ': ' + f[1] : f[0]; }).join('\n')
        };
    }

    /* ---------- Prepare enquiry + send by email ---------- */
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;

        var built = buildMessage();

        messageBox.value = built.text;
        output.hidden = false;
        statusEl.textContent = 'Sending your enquiry…';

        if (typeof emailjs !== 'undefined') {
            emailjs.send('service_9b424pr', 'template_mya197q', {
                subject: 'JKM Travels Enquiry',
                name: built.data.get('name'),
                message: built.text
            }).then(function (response) {
                console.log('SUCCESS!', response.status, response.text);
                statusEl.textContent = 'Enquiry sent successfully. JKM Tours & Travels will contact you to confirm availability and rates. You can also send the same details on WhatsApp.';
            }).catch(function (error) {
                console.error('FAILED...', error);
                statusEl.textContent = 'We could not send your enquiry online. Please send it on WhatsApp or copy the message below and share it with JKM Tours & Travels.';
            });
        } else {
            statusEl.textContent = 'Online sending is unavailable right now. Please send your enquiry on WhatsApp or copy the message below.';
        }

        output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    /* ---------- Send on WhatsApp ---------- */
    if (waButton) {
        waButton.addEventListener('click', function () {
            if (!form.reportValidity()) return;

            var built = buildMessage();
            messageBox.value = built.text;
            output.hidden = false;

            if (window.JKM && window.JKM.waReady()) {
                window.open(window.JKM.waUrl(built.text), '_blank', 'noopener');
            } else {
                statusEl.textContent = 'WhatsApp booking will be available soon. Please use "Prepare Booking Enquiry" or copy the message below.';
            }
        });
    }

    /* ---------- Copy ---------- */
    var copyBtn = document.getElementById('copyBooking');
    if (copyBtn) {
        copyBtn.addEventListener('click', async function () {
            try {
                await navigator.clipboard.writeText(messageBox.value);
                this.textContent = 'Copied ✓';
            } catch (e) {
                messageBox.focus();
                messageBox.select();
                this.textContent = 'Select and copy the enquiry';
            }
        });
    }
})();
