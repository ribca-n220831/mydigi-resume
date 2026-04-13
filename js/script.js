$(document).ready(function() {
    
    // 1. Initialize Tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    })

    // 2. Initialize Popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl)
    })

    // 3. Handle Events (jQuery click/hover) and Dynamic Modal
    $('.view-project').on('click', function() {
        // Extract data attributes from button
        const title = $(this).data('title');
        const desc = $(this).data('desc');
        const img = $(this).data('img');

        // Update modal content dynamically
        $('#modalTitle').text(title);
        $('#modalDesc').text(desc);
        $('#modalImg').attr('src', img);

        // Show modal via Bootstrap JS object or jQuery wrapper (we use Bootstrap class natively)
        const projectModal = new bootstrap.Modal(document.getElementById('projectModal'));
        projectModal.show();
    });

    // Hover effect dynamically applying classes
    $('.list-group-item').hover(
        function() { $(this).addClass('bg-light text-primary shadow-sm'); },
        function() { $(this).removeClass('bg-light text-primary shadow-sm'); }
    );

    // 4. Form Validation Interception
    $('#contactForm').on('submit', function(event) {
        // Bootstrap standard validation logic check
        if (!this.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            
            // Show custom alert message if form is invalid (Show/Hide elements)
            $('#alert-container').html(`
                <div class="alert alert-danger alert-dismissible fade show animate-fade-in" role="alert">
                    <strong>Error:</strong> Please correct the highlighted fields before submitting.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `);
        } else {
            event.preventDefault(); // Just for demonstration to prevent actual reload
            $('#alert-container').html(`
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    <strong>Success!</strong> Your message has been successfully sent.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `);
            // Reset form visually
            $(this).removeClass('was-validated');
            this.reset();
            return false;
        }

        // Apply validation CSS classes globally
        $(this).addClass('was-validated');
    });

});
