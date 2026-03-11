  // Navigation functionality
        function showSection(sectionId) {
            // Hide all sections
            const sections = document.querySelectorAll('.content-section');
            sections.forEach(section => section.classList.remove('active'));
            
            // Show selected section
            document.getElementById(sectionId).classList.add('active');
            
            // Update nav items
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => item.classList.remove('active'));
            event.target.classList.add('active');
            
            // Update page title
            const titles = {
                'dashboard': 'Dashboard',
                'medicines': 'Medicine Management',
                'orders': 'Order Management',
                'customers': 'Customer Management',
                'inventory': 'Inventory Management',
                'reports': 'Reports & Analytics',
                'settings': 'Settings & Configuration'
            };
            document.getElementById('page-title').textContent = titles[sectionId];
        }

        // Modal functionality
        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'block';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
            }
        }

        // Search functionality
        function searchTable(input, tableId) {
            const filter = input.value.toLowerCase();
            const table = document.getElementById(tableId);
            const rows = table.getElementsByTagName('tr');
            
            for (let i = 1; i < rows.length; i++) {
                const row = rows[i];
                const cells = row.getElementsByTagName('td');
                let found = false;
                
                for (let j = 0; j < cells.length; j++) {
                    if (cells[j].textContent.toLowerCase().includes(filter)) {
                        found = true;
                        break;
                    }
                }
                
                row.style.display = found ? '' : 'none';
            }
        }

        // Form submissions
        document.getElementById('medicine-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const medicine = {
                name: formData.get('name'),
                category: formData.get('category'),
                price: formData.get('price'),
                stock: formData.get('stock'),
                expiry: formData.get('expiry')
            };
            
            addMedicineToTable(medicine);
            closeModal('medicine-modal');
            this.reset();
        });

        document.getElementById('customer-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const customer = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: formData.get('address')
            };
            
            addCustomerToTable(customer);
            closeModal('customer-modal');
            this.reset();
        });

        document.getElementById('user-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const password = formData.get('password');
            const confirmPassword = formData.get('confirm-password');
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            const user = {
                username: formData.get('username'),
                email: formData.get('email'),
                role: formData.get('role')
            };
            
            addUserToTable(user);
            closeModal('user-modal');
            this.reset();
        });

        // Settings form handlers
        document.getElementById('general-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('General settings saved successfully!');
        });

        document.getElementById('inventory-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Inventory settings saved successfully!');
        });

        document.getElementById('notification-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Notification settings saved successfully!');
        });

        document.getElementById('system-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('System settings saved successfully!');
        });

        document.getElementById('security-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Security settings saved successfully!');
        });

        function addMedicineToTable(medicine) {
            const tbody = document.getElementById('medicine-tbody');
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${medicine.name}</td>
                <td>${medicine.category}</td>
                <td>₹${medicine.price}</td>
                <td>${medicine.stock}</td>
                <td>${medicine.expiry}</td>
                <td>
                    <button class="btn btn-primary" style="margin-right: 5px;">Edit</button>
                    <button class="btn btn-danger" onclick="deleteRow(this)">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        }

        function addUserToTable(user) {
            const tbody = document.querySelector('#settings .table tbody');
            const row = document.createElement('tr');
            const roleColors = {
                'administrator': 'badge-success',
                'pharmacist': 'badge-warning',
                'cashier': 'badge badge-info',
                'inventory-manager': 'badge badge-secondary'
            };
            
            row.innerHTML = `
                <td>${user.username}</td>
                <td><span class="badge ${roleColors[user.role] || 'badge-secondary'}">${user.role.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span></td>
                <td>${user.email}</td>
                <td><span class="badge badge-success">Active</span></td>
                <td>Never</td>
                <td>
                    <button class="btn btn-primary" style="margin-right: 5px;">Edit</button>
                    <button class="btn btn-danger" onclick="deleteRow(this)">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        }

        function addCustomerToTable(customer) {
            const tbody = document.querySelector('#customer-table tbody');
            const customerId = 'CUST' + String(tbody.children.length + 1).padStart(3, '0');
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${customerId}</td>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.phone}</td>
                <td>0</td>
                <td>
                    <button class="btn btn-primary" style="margin-right: 5px;">Edit</button>
                    <button class="btn btn-danger" onclick="deleteRow(this)">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        }

        function deleteRow(button) {
            if (confirm('Are you sure you want to delete this item?')) {
                button.closest('tr').remove();
            }
        }

        // Animate stats on page load
        window.addEventListener('load', function() {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const finalValue = stat.textContent;
                stat.textContent = '0';
                
                // Simple animation for demo
                setTimeout(() => {
                    stat.textContent = finalValue;
                }, 500);
            });
        });
        