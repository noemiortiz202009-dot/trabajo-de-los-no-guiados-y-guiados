
        function showSection(section) {
            document.getElementById('home').style.display = 'none';
            document.getElementById('guiados').classList.remove('active');
            document.getElementById('noguiados').classList.remove('active');
            
            document.getElementById(section).classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function showHome() {
            document.getElementById('guiados').classList.remove('active');
            document.getElementById('noguiados').classList.remove('active');
            document.getElementById('home').style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    