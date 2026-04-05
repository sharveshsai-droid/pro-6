document.getElementById('grievanceForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('.submit-btn');
    const loader = submitBtn.querySelector('.loader');
    const formData = {
        name: document.getElementById('name').value,
        mobile: document.getElementById('mobile').value,
        subject: document.getElementById('subject').value
    };

    // Show loading
    submitBtn.classList.add('loading');
    submitBtn.querySelector('span').textContent = 'Submitting...';
    loader.style.display = 'inline-block';

    try {
        const response = await fetch('/.netlify/functions/send-sms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            // Show success page
            document.querySelector('.form').style.display = 'none';
            document.getElementById('successMessage').classList.remove('hidden');
        } else {
            alert('Submission failed. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Network error. Please check your connection.');
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.querySelector('span').textContent = 'Submit Complaint';
        loader.style.display = 'none';
    }
});