document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    const searchInput = document.getElementById('subjectSearch');
    const resultsContainer = document.getElementById('results');
    const filterChips = document.querySelectorAll('.filter-chip');
    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.querySelector('.close-btn');

    let currentSubject = 'all';
    let searchQuery = '';

    // Function to render cards
    function renderCards() {
        resultsContainer.innerHTML = '';
        
        const filteredData = knowledgeData.filter(item => {
            const matchesSubject = currentSubject === 'all' || item.subject === currentSubject;
            const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                 item.preview.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesSubject && matchesSearch;
        });

        if (filteredData.length === 0) {
            resultsContainer.innerHTML = `
                <div class="loading-container">
                    <p>Không tìm thấy kết quả nào phù hợp.</p>
                </div>
            `;
            return;
        }

        filteredData.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'knowledge-card';
            card.style.animationDelay = `${index * 0.05}s`;
            card.innerHTML = `
                <span class="card-tag">${item.category} | ${item.subject === 'calculus' ? 'Giải tích 1' : 'Đại số tuyến tính'}</span>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-preview">${item.preview}</p>
            `;
            card.addEventListener('click', () => openModal(item));
            resultsContainer.appendChild(card);
        });
    }

    // Modal logic
    function openModal(item) {
        modalBody.innerHTML = item.content;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Event Listeners
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCards();
    });

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentSubject = chip.dataset.subject;
            renderCards();
        });
    });

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Initial render
    renderCards();
});
