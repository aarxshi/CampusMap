/**
 * floors-data.js — floor plan data, keyed by building id
 *
 * FLOOR_DATA[bid] existing is what makes selectBuilding() show a
 * "View Floors" button for that building — buildings with no entry here
 * just don't get the button. Add more buildings by adding more keys.
 *
 * This is the schema the real backend's /api/floors/:buildingId will
 * eventually return — swapping the data source later is a fetch() call
 * in floors.js, not a rewrite of the rendering logic.
 *
 * Conventions (every building follows these):
 *  - Each floor has: floor, label, digitized, backgroundImage, rooms
 *  - depts / deptColors live at the BUILDING level only
 *  - room.department must match a key in that building's deptColors
 *  - room ids are unique within a building
 *  - points is either one polygon [[x,y],...] or several [[[x,y],...],...]
 *
 * The traced room polygons are approximate (good enough to click
 * accurately, not CAD-precision)
 */

const FLOOR_DATA = {
  '3':{
    alias: 'Automobile Building',
    depts: ['Automobile Engineering'],
    deptColors: {
      'Unassigned':                            '#b0aa9f',
      'Automobile Engineering':                '#16a34a',
    },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/3/floor0-3.png',
      //imageWidth: 356, imageHeight: 560,
      rooms: [
      { id: '1', roomNumber: 'AU-001', newRoomNumber: 'AU-LAB1', name: 'AU-LAB1', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'LAB', remarks: 'Engine Dismantling and Assembly Lab',
        points: [[89,239],[240,239],[240,314],[89,314]] },
      { id: '2', roomNumber: 'AU-002', newRoomNumber: 'AU-LAB2', name: 'AU-LAB2', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'LAB', remarks: 'Transmission lab & Electric Vehicle Lab',
        points: [[89,165],[240,165],[240,237],[89,237]] },
      { id: '3', roomNumber: 'AU-003', newRoomNumber: 'AU-LAB-3', name: 'AU-LAB-3', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'LAB', remarks: 'Service and Reconditioning Lab',
        points: [[88,91],[240,91],[240,163],[88,163]] },
      { id: '4', roomNumber: 'AU-004', newRoomNumber: 'AU-LAB-4A', name: 'AU-LAB-4A', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'LAB', remarks: 'Toyota Centre of Excellence',
        points: [[176,13],[270,13],[270,89],[176,89]] },
      { id: '5', roomNumber: 'AU-004', newRoomNumber: 'AU-LAB-4B', name: 'AU-LAB-4B', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'LAB', remarks: 'Project Lab',
        points: [[88,12],[174,12],[174,90],[88,90]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/3/floor1-3.png',
      //imageWidth: 435, imageHeight: 547,
      rooms: [
      { id: '17', roomNumber: 'AU 101', newRoomNumber: 'AU-CR1', name: 'AU-CR1', type: 'Classroom', assignable: true, department: 'Automobile Engineering', usedFor: 'CLASSROOM', remarks: 'For 3rd and 4th Sem classes of Automobile Engineering',
        points: [[18,342],[339,342],[339,444],[18,444]] },
      { id: '6', roomNumber: 'AU 102', newRoomNumber: 'AU-CR-2', name: 'AU-CR2', type: 'Classroom', assignable: true, department: 'Automobile Engineering', usedFor: 'CLASSROOM', remarks: 'For 5th and 6th Sem classes of Automobile Engineering',
        points: [[18,231],[340,231],[340,339],[18,339]] },
      { id: '7', roomNumber: 'AU 103', newRoomNumber: 'AU-CR-3', name: 'AU-CR-3', type: 'Classroom', assignable: true, department: 'Automobile Engineering', usedFor: 'CLASSROOM', remarks: 'For 7th and 8th Sem classes of Automobile Engineering',
        points: [[16,121],[339,121],[339,227],[16,227]] },
      { id: '8', roomNumber: 'AU 104', newRoomNumber: 'AU-SR', name: 'AU-SR', type: 'Staff Room', assignable: true, department: 'Automobile Engineering', usedFor: 'STAFF ROOM', remarks: 'Used for Staff Members of Automobile Engineering',
        points: [[16,11],[402,11],[402,119],[16,119]] },
      { id: '18', roomNumber: null, newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null,
        points: [[16,448],[86,448],[86,531],[16,531]] }
      ]
    },
    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/3/floor2-3.png',
      //imageWidth: 398, imageHeight: 549,
      rooms: [
      { id: '9', roomNumber: 'AU 201', newRoomNumber: 'AU-CR4', name: 'AU-CR4', type: 'Classroom', assignable: true, department: 'Automobile Engineering', usedFor: 'CLASSROOM', remarks: 'Available for other Departments- No projector',
        points: [[36,353],[305,353],[305,455],[36,455]] },
      { id: '10', roomNumber: 'AU 202', newRoomNumber: 'AU-TUT', name: 'AU-TUT', type: 'Classroom', assignable: true, department: 'Automobile Engineering', usedFor: 'CLASSROOM', remarks: 'Available for other departments- No projectors',
        points: [[35,246],[306,246],[306,348],[35,348]] },
      { id: '11', roomNumber: 'AU 203', newRoomNumber: 'AU-LAB5/LAB6', name: 'AU-LAB5/LAB6', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'LAB', remarks: 'Autotronic lab and CAMD Lab. Proposed and budgeted for new lab to be set up for AU Students',
        points: [[34,140],[306,140],[306,243],[34,243]] },
      { id: '19', roomNumber: null, newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null,
        points: [[35,459],[90,459],[90,538],[35,538]] },
      { id: '13', roomNumber: 'AU 205', newRoomNumber: 'AU-OFF/AU-HoD', name: 'AU-OFF/AU-HoD', type: 'Office', assignable: true, department: 'Automobile Engineering', usedFor: 'HoD ROOM & OFFICE', remarks: 'Automobile Engineering HoD Room & Dept Office',
        points: [[120,30],[358,30],[358,115],[120,115]] },
      { id: '12', roomNumber: 'AU 204', newRoomNumber: 'AU-LIB', name: 'AU-LIB', type: 'Library', assignable: true, department: 'Automobile Engineering', usedFor: 'LIBRARY', remarks: 'Automobile Engineering Library',
        points: [[34,31],[117,31],[117,138],[34,138]] }
      ]
    },
    {
      floor: 3, label: '3rd Floor', digitized: true,
      backgroundImage: 'floorplans/3/floor3-3.png',
      //imageWidth: 331, imageHeight: 553,
      rooms: [
      { id: '16', roomNumber: 'AU-303', newRoomNumber: 'FY-LAB3', name: 'FY-LAB3', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'FY-LAB', remarks: 'Reverse Engineering for first year students',
        points: [[20,45],[262,45],[262,249],[20,249]] },
      { id: '15', roomNumber: 'AU-302', newRoomNumber: 'FY-LAB2', name: 'FY-LAB2', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'LAB', remarks: 'Welding lab for first year students',
        points: [[50,253],[262,253],[262,355],[50,355]] },
      { id: '14', roomNumber: 'AU-301', newRoomNumber: 'FY-LAB1', name: 'FY-LAB1', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'FY-LAB', remarks: '3D printing lab for first year students',
        points: [[50,356],[262,356],[262,453],[50,453]] }
      ]
    },
    ]
  },


  '4': {
    alias: 'NEB',
    depts: ['Civil Engineering', 'Computer Science and Business Systems', 'Aeronautical Engineering',
            'Computer Science and Data Science', 'Management Studies', 'Mathematics'],
    deptColors: {
      'Civil Engineering':                     '#0ea5e9',
      'Computer Science and Business Systems': '#8b5cf6',
      'Aeronautical Engineering':              '#16a34a',
      'Computer Science and Data Science':     '#ca8a04',
      'Management Studies':                    '#dc2626',
      'Mathematics':                           '#0d9488',
      'Unassigned':                            '#b0aa9f',
      'Chemical Engineering':                  '#8b5cf6',
      'IEDC':                                  '#ca8a04',
      'Automobile Engineering':                '#16a34a',
      'ERP': '#8b5cf6',
    },
    floors: [
      {
        floor: 0, label: 'Ground Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor0-neb.png',
        imageWidth: 532, imageHeight: 535,
        rooms: [
        { id: '2', roomNumber: 'AE-002', newRoomNumber: 'AE-LAB2', name: 'AE-LAB2', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'AERO-LAB-2', remarks: 'AIRCRAFT PROPULTION LAB',
          points: [[[97,45],[436,45],[436,118],[97,118]],[[116,117],[436,117],[436,169],[116,169]]] },
        { id: '1', roomNumber: 'AE-001', newRoomNumber: 'AE-LAB1', name: 'AE-LAB1', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'AERO-LAB-1', remarks: 'FLUID MECHANICS LAB',
          points: [[30,183],[114,183],[114,427],[30,427]] },
        { id: '5', roomNumber: 'AE-104', newRoomNumber: 'AE-UPS', name: 'AE-UPS', type: 'Facilities', assignable: false, department: null, usedFor: 'UPS/PANEL ROOM', remarks: 'USED BY FACILITIES',
          points: [[361,175],[438,175],[438,203],[361,203]] },
        { id: '7', roomNumber: '001B', newRoomNumber: 'R&D CENTRE', name: 'R&D CENTRE', type: 'R&D', assignable: true, department: 'Aeronautical Engineering', usedFor: 'AERO-R&D CENTRE',
          points: [[31,46],[94,46],[94,135],[31,135]] },
        { id: '6', roomNumber: '001A', newRoomNumber: 'LAB', name: 'LAB', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'PROJECT LAB',
          points: [[30,137],[111,137],[111,180],[30,180]] },
        { id: '3', roomNumber: 'AE-003', newRoomNumber: 'AE-LAB3', name: 'AE-LAB3', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'AERO-LAB-3', remarks: 'AERODYNAMICS LAB',
          points: [[362,208],[438,208],[438,282],[362,282]] },
        { id: '4', roomNumber: 'AE-004', newRoomNumber: 'AE-LAB-4', name: 'AE-LAB-4', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'AERO-LAB-4', remarks: 'ENERGY CONVERSION LAB',
          points: [[328,282],[439,282],[439,429],[328,429]] }
        ]
      },

      {
        floor: 1, label: '1st Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor1-neb.png',
        //imageWidth: 523, imageHeight: 536,
        rooms: [
        { id: '8', roomNumber: 'CSBS-103', newRoomNumber: 'CSBS-CR1', name: 'CSBS-CR1', type: 'Classroom', assignable: true, department: 'Computer Science and Business Systems', usedFor: 'CLASSROOM',
          points: [[34,54],[126,54],[126,173],[34,173]] },
        { id: '9', roomNumber: 'CHEMICAL-104', newRoomNumber: 'CH-CR2', name: 'CH-CR2', type: 'Classroom', assignable: true, department: 'Chemical Engineering', usedFor: 'CLASSROOM',
          points: [[132,55],[248,55],[248,195],[132,195]] },
        { id: '10', roomNumber: 'CSDS-105', newRoomNumber: 'CSDS-CR3', name: 'CSDS-CR3', type: 'Classroom', assignable: true, department: 'Computer Science and Data Science', usedFor: 'CLASSROOM',
          points: [[254,55],[371,55],[371,195],[254,195]] },
        { id: '11', roomNumber: 'CSBS-106', newRoomNumber: 'CSBS-CR2', name: 'CSBS-CR2', type: 'Classroom', assignable: true, department: 'Computer Science and Business Systems', usedFor: 'CLASSROOM',
          points: [[374,55],[498,55],[498,195],[374,195]] },
        { id: '12', roomNumber: 'HoD 107', newRoomNumber: 'VACANT', name: '107', type: 'HoD Room', assignable: true, department: 'Unassigned', usedFor: 'HoD ROOM', remarks: 'VACANT',
          points: [[[408,197],[496,197],[496,236],[408,236]],[[451,232],[496,232],[496,256],[451,256]]] },
        { id: '13', roomNumber: '108', newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOMS',
          points: [[[410,238],[450,238],[450,317],[410,317]],[[445,260],[494,260],[494,317],[445,317]]] },
        { id: '7b', roomNumber: 'MBA-102', newRoomNumber: 'MBA-CR3', name: 'MBA-CR3', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'CLASSROOM',
          points: [[[13,176],[97,176],[97,233],[13,233]],[[37,227],[97,227],[97,301],[37,301]]] },
        { id: '6b', roomNumber: 'CHEMICAL-101', newRoomNumber: 'CH-CR1', name: 'CH-CR1', type: 'Classroom', assignable: true, department: 'Chemical Engineering', usedFor: 'CLASSROOM',
          points: [[35,303],[126,303],[126,490],[35,490]] },
        { id: '14', roomNumber: 'CHEMISTRY-109', newRoomNumber: 'CHE-R&D', name: 'CHE-R&D', type: 'R&D', assignable: true, department: 'Chemical Engineering', usedFor: 'R&D CENTRE',
          points: [[253,429],[310,429],[310,487],[253,487]] },
        { id: '15', roomNumber: 'M-110', newRoomNumber: 'MATHS-SR', name: 'MATHS-SR', type: 'Staff Room', assignable: true, department: 'Mathematics', usedFor: 'FACULTY ROOM',
          points: [[372,361],[495,361],[495,487],[372,487]] }
        ]
      },

      {
        floor: 2, label: '2nd Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor2-neb.png',
        //imageWidth: 523, imageHeight: 518,
        rooms: [
        { id: '19', roomNumber: 'CSDS-203', newRoomNumber: 'CSDS-CR1', name: 'CSDS-CR1', type: 'Classroom', assignable: true, department: 'Computer Science and Data Science', usedFor: 'CLASSROOM',
          points: [[33,45],[125,45],[125,163],[33,163]] },
        { id: '20', roomNumber: 'CSDS-204', newRoomNumber: 'CSDS-CR2', name: 'CSDS-CR2', type: 'Classroom', assignable: true, department: 'Computer Science and Data Science', usedFor: 'CLASSROOM',
          points: [[127,44],[244,44],[244,182],[127,182]] },
        { id: '21', roomNumber: 'CSDS-205', newRoomNumber: 'CSDS-LAB 1/2', name: 'CSDS-LAB 1/2', type: 'Lab', assignable: true, department: 'Computer Science and Data Science', usedFor: 'CSDS-LAB 1/2',
          points: [[248,46],[363,46],[363,184],[248,184]] },
        { id: '22', roomNumber: 'CSDS-206', newRoomNumber: 'CSDS-LAB 3/4', name: 'CSDS-LAB 3/4', type: 'Lab', assignable: true, department: 'Computer Science and Data Science', usedFor: 'CSDS-LAB 3/4',
          points: [[367,46],[485,46],[485,183],[367,183]] },
        { id: '23', roomNumber: 'CSDS-207', newRoomNumber: 'CSDS-HoD', name: 'CSDS-HoD', type: 'HoD ROOM', assignable: true, department: 'Computer Science and Data Science', usedFor: 'HoD ROOM',
          points: [[[401,187],[486,187],[486,223],[401,223]],[[444,219],[486,219],[486,246],[444,246]]] },
        { id: '24', roomNumber: 'CSDS-208', newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null,
          points: [[[401,226],[440,226],[440,305],[401,305]],[[434,248],[486,248],[486,305],[434,305]]] },
        { id: '17', roomNumber: 'CSDS FY-201', newRoomNumber: 'CSDS-FY-CR', name: 'CSDS-FY-CR', type: 'Classroom', assignable: true, department: 'Computer Science and Data Science', usedFor: 'FIRST YEAR CSDS CLASSROOM',
          points: [[33,291],[123,291],[123,473],[33,473]] },
        { id: '18', roomNumber: 'CSDS-202', newRoomNumber: 'CSDS-TUT', name: 'CSDS-TUT', type: 'Classroom', assignable: true, department: 'Computer Science and Data Science', usedFor: 'CSDS TUTORIAL ROOM',
          points: [[[12,167],[96,167],[96,221],[12,221]],[[34,205],[96,205],[96,288],[34,288]]] },
        { id: '25', roomNumber: 'CSDS-209', newRoomNumber: 'CSDS-SR', name: 'CSDS-SR', type: 'Staff Room', assignable: true, department: 'Computer Science and Data Science', usedFor: 'FACULTY ROOM',
          points: [[248,413],[306,413],[306,472],[248,472]] },
        { id: '26', roomNumber: 'CSDS-210', newRoomNumber: 'CSDS-OFF', name: 'CSDS-OFF', type: 'Office', assignable: true, department: 'Computer Science and Data Science', usedFor: 'DEPT. OFFICE ROOM',
          points: [[364,348],[486,348],[486,473],[364,473]] }
        ],
      },
      {
        floor: 3, label: '3rd Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor3-neb.png',
        //imageWidth: 587, imageHeight: 569,
        rooms: [
        { id: '26b', roomNumber: 'FY-301', newRoomNumber: 'FY-CR', name: 'FY-CR', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'CLASSROOM',
          points: [[36,321],[139,321],[139,525],[36,525]] },
        { id: '27', roomNumber: 'EDP-302', newRoomNumber: 'EDP-302', name: 'EDP-302', type: 'Office', assignable: true, department: 'ERP', usedFor: 'OFFICE ROOM', remarks: 'ERP OFFICE STAFF',
          points: [[[12,179],[106,179],[106,239],[12,239]],[[36,231],[107,231],[107,315],[36,315]]] },
        { id: '28', roomNumber: 'CVL-303', newRoomNumber: 'CVL-CR1', name: 'CVL-CR1', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'CLASSROOM',
          points: [[37,41],[138,41],[138,174],[37,174]] },
        { id: '29', roomNumber: 'CVL-304', newRoomNumber: 'CVL-CR2', name: 'CVL-CR2', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'CLASSROOM',
          points: [[143,41],[276,41],[276,197],[143,197]] },
        { id: '30', roomNumber: 'CVL-305', newRoomNumber: 'CVL-CR3', name: 'CVL-CR3', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'CLASSROOM',
          points: [[280,39],[412,39],[412,199],[280,199]] },
        { id: '31', roomNumber: 'CVL-306', newRoomNumber: 'CVL-CR4', name: 'CVL-CR4', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'CLASSROOM',
          points: [[418,40],[552,40],[552,197],[418,197]] },
        { id: '32', roomNumber: 'MATHS-307', newRoomNumber: 'MATHS-307', name: 'MATHS-307', type: 'HoD ROOM', assignable: true, department: 'Mathematics', usedFor: 'HoD ROOM', remarks: 'MATHS-HoD/OFF',
          points: [[[456,201],[552,201],[552,244],[456,244]],[[501,237],[551,237],[551,267],[501,267]]] },
        { id: '33', roomNumber: '308', newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM',
          points: [[[454,245],[497,245],[497,335],[454,335]],[[490,270],[550,270],[550,336],[490,336]]] },
        { id: '34', roomNumber: 'MATHS-309', newRoomNumber: 'MATHS-SR', name: 'MATHS-SR', type: 'Staff Room', assignable: true, department: 'Mathematics', usedFor: 'FACULTY ROOM', remarks: 'MATHS STAFF ROOM',
          points: [[415,384],[550,384],[550,527],[415,527]] },
        { id: '35', roomNumber: 'MATHS-310', newRoomNumber: 'MATHS-SR', name: 'MATHS-SR', type: 'Staff Room', assignable: true, department: 'Mathematics', usedFor: 'MATHS STAFF ROOM',
          points: [[280,459],[346,459],[346,525],[280,525]] }
        ]
      },

      {
        floor: 4, label: '4th Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor4-neb.png',
        //imageWidth: 581, imageHeight: 590,
        rooms: [
        { id: '35b', roomNumber: 'AE-401', newRoomNumber: 'AE-CR1', name: 'AE-CR1', type: 'Classroom', assignable: true, department: 'Aeronautical Engineering', usedFor: 'CLASSROOM',
          points: [[38,325],[141,325],[141,531],[38,531]] },
        { id: '36', roomNumber: 'AE-402', newRoomNumber: 'AE-TUT', name: 'AE-TUT', type: 'Classroom', assignable: true, department: 'Aeronautical Engineering', usedFor: 'TUTORIAL ROOM',
          points: [[[14,185],[106,185],[106,247],[14,247]],[[38,239],[105,239],[105,323],[38,323]]] },
        { id: '37', roomNumber: 'AE-403', newRoomNumber: 'AE-LAB5', name: 'AE-LAB5', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'UAV/STRUCTURES/LAB',
          points: [[38,51],[138,51],[138,181],[38,181]] },
        { id: '38', roomNumber: 'AE-404', newRoomNumber: 'AE-CR2', name: 'AE-CR2', type: 'Classroom', assignable: true, department: 'Aeronautical Engineering', usedFor: 'CLASSROOM',
          points: [[144,50],[276,50],[276,207],[144,207]] },
        { id: '39', roomNumber: 'AE-405', newRoomNumber: 'AE-LAB6', name: 'AE-LAB6', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'AERO-COMPUTER LAB',
          points: [[279,50],[411,50],[411,207],[279,207]] },
        { id: '40', roomNumber: 'AE-406', newRoomNumber: 'AE-CR3', name: 'AE-CR3', type: 'Classroom', assignable: true, department: 'Aeronautical Engineering', usedFor: 'CLASSROOM',
          points: [[415,48],[548,48],[548,205],[415,205]] },
        { id: '41', roomNumber: 'AE-407', newRoomNumber: 'AE-HoD', name: 'AE-HoD', type: 'HoD ROOM', assignable: true, department: 'Aeronautical Engineering', usedFor: 'HoD ROOM',
          points: [[[453,209],[549,209],[549,251],[453,251]],[[500,245],[549,245],[549,275],[500,275]]] },
        { id: '42', roomNumber: 'AE-408', newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null,
          points: [[[453,253],[499,253],[499,342],[453,342]],[[489,277],[548,277],[548,343],[489,343]]] },
        { id: '43', roomNumber: 'AE-409', newRoomNumber: 'AE-SR', name: 'AE-SR', type: 'Staff Room', assignable: true, department: 'Aeronautical Engineering', usedFor: 'FACULTY ROOM',
          points: [[411,391],[548,391],[548,533],[411,533]] },
        { id: '44', roomNumber: 'AE-410', newRoomNumber: 'AE-OFFICE', name: 'AE-OFFICE', type: 'Office', assignable: true, department: 'Aeronautical Engineering', usedFor: 'DEPT. ROOM',
          points: [[278,465],[346,465],[346,532],[278,532]] }
        ]

      },

      {
        floor: 5, label: '5th Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor5-neb.png',
        //imageWidth: 495, imageHeight: 459,
        rooms: [
        { id: '44b', roomNumber: 'AE-501', newRoomNumber: 'AE-LAB7', name: 'AE-LAB7', type: 'Lab', assignable: true, department: 'Aeronautical Engineering', usedFor: 'RESEARCH & INNOVATION LAB', remarks: 'AERO-X-CAT-LAB',
          points: [[29,252],[117,252],[117,427],[29,427]] },
        { id: '45', roomNumber: 'CVL-502', newRoomNumber: 'CVL-PGCR1', name: 'CVL-PGCR1', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'PG CLASSROOM', remarks: 'CVL-PG',
          points: [[[9,130],[90,130],[90,185],[9,185]],[[31,178],[88,178],[88,248],[31,248]]] },
        { id: '46', roomNumber: 'AU-503', newRoomNumber: 'AU-503', name: 'AU-503', type: 'Lab', assignable: true, department: 'Automobile Engineering', usedFor: 'MODELLING & SIMULATION LAB', remarks: 'SHIFTED TO AUTO BLOCK',
          points: [[29,15],[116,15],[116,127],[29,127]] },
        { id: '47', roomNumber: 'CVL-504', newRoomNumber: 'CVL-LAB1', name: 'CVL-LAB1', type: 'Lab', assignable: true, department: 'Civil Engineering', usedFor: 'LAB', remarks: 'CVL-CAD-LAB',
          points: [[120,16],[232,16],[232,148],[120,148]] },
        { id: '48', roomNumber: 'IEDC-505', newRoomNumber: 'IEDC', name: 'IEDC', type: 'Office', assignable: true, department: 'IEDC', usedFor: 'IEDC CENTRE',
          points: [[236,16],[347,16],[347,147],[236,147]] },
        { id: '49', roomNumber: 'CSBS-506', newRoomNumber: 'CSBS-LAB1/2', name: 'CSBS-LAB1/2', type: 'Lab', assignable: true, department: 'Computer Science and Business Systems', usedFor: 'LAB',
          points: [[351,15],[467,15],[467,149],[351,149]] },
        { id: '50', roomNumber: 'CSBS-507', newRoomNumber: 'CSBS-HoD', name: 'CSBS-HoD', type: 'HoD ROOM', assignable: true, department: 'Computer Science and Business Systems', usedFor: 'HoD ROOM',
          points: [[[384,153],[467,153],[467,185],[384,185]],[[423,181],[467,181],[467,207],[423,207]]] },
        { id: '51', roomNumber: 'CVL-510', newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null,
          points: [[[384,187],[420,187],[420,265],[384,265]],[[413,210],[466,210],[466,267],[413,267]]] },
        { id: '52', roomNumber: 'CVL-509', newRoomNumber: 'CVL-SR', name: 'CVL-SR', type: 'Staff Room', assignable: true, department: 'Civil Engineering', usedFor: 'FACULTY ROOM',
          points: [[348,307],[466,307],[466,428],[348,428]] },
        { id: '53', roomNumber: 'CVL-508', newRoomNumber: 'CVL-SR', name: 'CVL-SR', type: 'Staff Room', assignable: true, department: 'Civil Engineering', usedFor: 'FACULTY ROOM',
          points: [[234,369],[292,369],[292,428],[234,428]] }
        ]
      },

      {
        floor: 6, label: '6th Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor6-neb.png',
        //imageWidth: 513, imageHeight: 504,
        rooms: [
        { id: '53b', roomNumber: 'CVL-601', newRoomNumber: 'CVL-CR5', name: 'CVL-CR5', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'CLASSROOM',
          points: [[34,285],[126,285],[126,471],[34,471]] },
        { id: '54', roomNumber: 'CVL-602', newRoomNumber: 'CVL-PGCR2', name: 'CVL-PGCR2', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'PG CLASSROOM',
          points: [[[14,159],[97,159],[97,214],[14,214]],[[36,210],[97,210],[97,284],[36,284]]] },
        { id: '55', roomNumber: 'CVL-603', newRoomNumber: 'CVL-LIB', name: 'CVL-LIB', type: 'LIBRARY', assignable: true, department: 'Civil Engineering', usedFor: 'LIBRARY',
          points: [[34,38],[125,38],[125,156],[34,156]] },
        { id: '56', roomNumber: 'CVL-604', newRoomNumber: 'CVL-CR6', name: 'CVL-CR6', type: 'Classroom', assignable: true, department: 'Civil Engineering', usedFor: 'CLASSROOM',
          points: [[129,37],[247,37],[247,179],[129,179]] },
        { id: '57', roomNumber: 'CSECY-605', newRoomNumber: 'CSBS-LAB3/4', name: 'CSBS-LAB3/4', type: 'Lab', assignable: true, department: 'Computer Science and Business Systems', usedFor: 'CSBS-LAB3/4',
          points: [[250,37],[369,37],[369,177],[250,177]] },
        { id: '58', roomNumber: 'CVL-606', newRoomNumber: 'CVL-SR', name: 'CVL-SR', type: 'Staff Room', assignable: true, department: 'Civil Engineering', usedFor: 'FACULTY ROOM',
          points: [[372,39],[490,39],[490,177],[372,177]] },
        { id: '59', roomNumber: 'CVL-607', newRoomNumber: 'CVL-HoD', name: 'CVL-HoD', type: 'HoD ROOM', assignable: true, department: 'Civil Engineering', usedFor: 'HoD ROOM',
          points: [[[407,183],[490,183],[490,219],[407,219]],[[448,211],[490,211],[490,238],[448,238]]] },
        { id: '60', roomNumber: 'CVL-610', newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null,
          points: [[[406,220],[445,220],[445,299],[406,299]],[[438,240],[490,240],[490,301],[438,301]]] },
        { id: '62', roomNumber: 'CVL-609', newRoomNumber: 'CVL-OFF', name: 'CVL-OFF', type: 'Office', assignable: true, department: 'Civil Engineering', usedFor: 'OFFICE ROOM',
          points: [[252,407],[310,407],[310,469],[252,469]] },
        { id: '61', roomNumber: 'CVL-608', newRoomNumber: 'CVL-SR', name: 'CVL-SR', type: 'Staff Room', assignable: true, department: 'Civil Engineering', usedFor: 'FACULTY ROOM',
          points: [[368,343],[491,343],[491,471],[368,471]] }
        ]
      },

      {
        floor: 7, label: '7th Floor', digitized: true,
        backgroundImage: 'floorplans/4/floor7-neb.png',
        //imageWidth: 531, imageHeight: 664,
        rooms: [
        { id: '66', roomNumber: '706', newRoomNumber: 'MBA-GR2', name: 'MBA-GR2', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'CLASSROOM',
          points: [[374,32],[483,32],[483,215],[374,215]] },
        { id: '66b', roomNumber: '705', newRoomNumber: 'MBA-GR2', name: 'MBA-GR2', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'CLASSROOM',
          points: [[259,30],[370,30],[370,212],[259,212]] },
        { id: '65', roomNumber: '704', newRoomNumber: 'MBA-GR1', name: 'MBA-GR1', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'CLASSROOM',
          points: [[139,29],[254,29],[254,209],[139,209]] },
        { id: '64', roomNumber: '703', newRoomNumber: 'MBA-CR2', name: 'MBA-CR2', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'CLASSROOM',
          points: [[50,29],[134,29],[134,183],[50,183]] },
        { id: '63', roomNumber: '702', newRoomNumber: 'MBA-TUT', name: 'MBA-TUT', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'TUTORIAL ROOM',
          points: [[51,184],[108,184],[108,352],[51,352]] },
        { id: '67', roomNumber: '707', newRoomNumber: 'MBA-HoD', name: 'MBA-HoD', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'HoD ROOM',
          points: [[406,221],[485,221],[485,278],[406,278]] },
        { id: '62b', roomNumber: '701', newRoomNumber: 'MBA-CR1', name: 'MBA-CR1', type: 'Classroom', assignable: true, department: 'Management Studies', usedFor: 'CLASSROOM',
          points: [[48,354],[138,354],[138,546],[48,546]] },
        { id: '68', roomNumber: '709', newRoomNumber: 'MBA-SR', name: 'MBA-SR', type: 'Staff Room', assignable: true, department: 'Management Studies', usedFor: 'FACULTY ROOM',
          points: [[376,435],[486,435],[486,595],[376,595]] },
        { id: '70', roomNumber: '710', newRoomNumber: 'MBA-OFF DEPT', name: 'MBA-OFF DEPT', type: 'Office', assignable: true, department: 'Management Studies',
          points: [[256,502],[314,502],[314,571],[256,571]] },
        { id: '68b', roomNumber: '708', newRoomNumber: 'RESTROOM', name: 'RESTROOM', type: 'Facilities', assignable: false, department: null,
          points: [[405,282],[486,282],[486,373],[405,373]] }
        ]
      },
    ],
  },

  '5':{
    alias: 'Mechanical Block',
    depts: ['Mechanical Engineering'],
    deptColors: {
      'Unassigned':                            '#b0aa9f',
      'Mechanical Engineering':                '#9624e1',
    },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/5/floor0-5.png',
      //imageWidth: 444, imageHeight: 771,
      rooms: [
      { id: '112', roomNumber: 'HoD ROOM', newRoomNumber: 'ME-004', name: 'ME-004', type: 'HoD ROOM', assignable: true, department: 'Mechanical Engineering', usedFor: 'HoD ROOM',
        points: [[132,559],[207,559],[207,636],[132,636]] },
      { id: '118', roomNumber: 'FACULTY CABIN 1', newRoomNumber: 'ME-001', name: 'ME-001', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'PROFESSOR ROOM',
        points: [[214,560],[263,560],[263,616],[214,616]] },
      { id: '119', roomNumber: 'FACULTY CABIN 2', newRoomNumber: 'ME-002', name: 'ME-002', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'NBA ROOM',
        points: [[266,560],[321,560],[321,616],[266,616]] },
      { id: '120', roomNumber: 'FACULTY CABIN 3', newRoomNumber: 'ME-003', name: 'ME-003', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'PROFESSOR ROOM',
        points: [[326,559],[380,559],[380,617],[326,617]] },
      { id: '113', roomNumber: 'ENERGY CONVERSION ENGINEERING LAB', newRoomNumber: 'ME-005', name: 'ME-005', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME. DEPT LABORATORY',
        points: [[132,344],[248,344],[248,553],[132,553]] },
      { id: '117', roomNumber: 'HEAT TRANSFER LAB', newRoomNumber: 'ME-009', name: 'ME-009', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY',
        points: [[254,343],[381,343],[381,554],[254,554]] },
      { id: '116', roomNumber: 'ELECTRIC VEHICLE LAB', newRoomNumber: 'ME-008', name: 'ME-008', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY',
        points: [[[254,241],[380,241],[380,287],[254,287]],[[253,281],[332,281],[332,337],[253,337]]] },
      { id: '114', roomNumber: 'STAFF HALL 1', newRoomNumber: 'ME-006', name: 'ME-006', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'STAFF ROOM',
        points: [[162,17],[261,17],[261,232],[162,232]] },
      { id: '115', roomNumber: 'STORE ROOM', newRoomNumber: 'ME-007', name: 'ME-007', type: 'Store Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'DEPARTMENT RAW MATERIAL STORES',
        points: [[267,16],[350,16],[350,175],[267,175]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/5/floor1-5.png',
      //imageWidth: 323, imageHeight: 682,
      rooms: [
      { id: '123', roomNumber: 'ME102', newRoomNumber: 'ME-102', name: 'ME-102', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM',
        points: [[72,477],[173,477],[173,592],[72,592]] },
      { id: '122', roomNumber: 'ME101', newRoomNumber: 'ME-101', name: 'ME-101', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM',
        points: [[178,478],[288,478],[288,591],[178,591]] },
      { id: '124', roomNumber: 'ME103', newRoomNumber: 'ME-103', name: 'ME-103', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM',
        points: [[73,336],[174,336],[174,472],[73,472]] },
      { id: '126', roomNumber: 'ME104', newRoomNumber: 'ME-105', name: 'ME-105', type: 'Seminar Hall', assignable: true, department: 'Mechanical Engineering', usedFor: 'DEPT. SEMINAR HALL',
        points: [[180,248],[287,248],[287,472],[180,472]] },
      { id: '125', roomNumber: 'STAFF ROOM 4', newRoomNumber: 'ME-104', name: 'ME-104', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'STAFF ROOM',
        points: [[101,271],[174,271],[174,331],[101,331]] },
      { id: '127', roomNumber: 'STAFF HALL 3', newRoomNumber: 'ME-106', name: 'ME-106', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'STAFF ROOM',
        points: [[98,51],[184,51],[184,237],[98,237]] },
      { id: '128', roomNumber: 'STAFF HALL 2', newRoomNumber: 'ME-107', name: 'ME-107', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'STAFF ROOM',
        points: [[188,50],[262,50],[262,238],[188,238]] }
      ]
    },
    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/5/floor2-5.png',
      //imageWidth: 335, imageHeight: 544,
      rooms: [
      { id: '134', roomNumber: 'ME205', newRoomNumber: 'ME-205', name: 'ME-205', type: 'Library', assignable: true, department: 'Mechanical Engineering', usedFor: 'DEPT. LIBRARY',
        points: [[110,213],[180,213],[180,259],[110,259]] },
      { id: '132', roomNumber: 'ME203', newRoomNumber: 'ME-203', name: 'ME-203', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM',
        points: [[82,263],[178,263],[178,373],[82,373]] },
      { id: '133', roomNumber: 'ME204(3D EXPERIENCE/CIM LAB)', newRoomNumber: 'ME-204', name: 'ME-204', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY',
        points: [[183,194],[288,194],[288,371],[183,371]] },
      { id: '130', roomNumber: 'ME201', newRoomNumber: 'ME-201', name: 'ME-201', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM',
        points: [[183,375],[288,375],[288,465],[183,465]] },
      { id: '131', roomNumber: 'ME202', newRoomNumber: 'ME-202', name: 'ME-202', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM',
        points: [[83,375],[178,375],[178,465],[83,465]] }
      ]
    },
    ]
  },

  '6':{
    alias: 'Mechanical Workshop Block',
    depts: ['Mechanical Engineering'],
    deptColors: {
      'Unassigned':                            '#b0aa9f',
      'Mechanical Engineering':                '#9624e1',
    },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/6/floor0-6.png',
      //imageWidth: 423, imageHeight: 502,
      rooms: [
      { id: '138', roomNumber: 'F&F LAB', newRoomNumber: 'MWS-002', name: 'MWS-002', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY', remarks: 'MANUFACTURING PRACTICES LAB 1',
        points: [[46,155],[180,155],[180,397],[46,397]] },
      { id: '140', roomNumber: 'MACHINE SHOP LAB', newRoomNumber: 'MWS-004', name: 'MWS-004', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY', remarks: 'MANUFACTURING PRACTICES LAB 2',
        points: [[190,252],[366,252],[366,440],[190,440]] },
      { id: '139', roomNumber: 'PG CLASS ROOM 1', newRoomNumber: 'MWS-003', name: 'MWS-003', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'GIRLS COMMON ROOM', remarks: 'PG CLASS ROOM 1',
        points: [[46,15],[118,15],[118,81],[46,81]] },
      { id: '141', roomNumber: 'FM LAB', newRoomNumber: 'MWS-005', name: 'MWS-005', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT LABORATORY', remarks: 'FLUID MECHANICS LAB',
        points: [[[85,87],[180,87],[180,149],[85,149]],[[45,88],[80,88],[80,147],[45,147]],[[72,132],[96,132],[96,148],[72,148]]] },
      { id: '137', roomNumber: 'FACULTY CABIN', newRoomNumber: 'MWS-001', name: 'MWS-001', type: 'Staff Room', assignable: true, department: 'Mechanical Engineering', usedFor: 'STAFF ROOM',
        points: [[47,403],[180,403],[180,440],[47,440]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/6/floor1-6.png',
      //imageWidth: 423, imageHeight: 523,
      rooms: [
      { id: '143', roomNumber: 'MF 1', newRoomNumber: 'MWS-101', name: 'MWS-101', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY', remarks: 'Computer Aided Modelling & Analysis LAB',
        points: [[51,386],[144,386],[144,459],[51,459]] },
      { id: '144', roomNumber: 'MF2', newRoomNumber: 'MWS-102', name: 'MWS-102', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY', remarks: 'Computer Aided Machine Drawing LAB',
        points: [[51,318],[144,318],[144,381],[51,381]] },
      { id: '145', roomNumber: 'MF3', newRoomNumber: 'MWS-103', name: 'MWS-103', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT. LABORATORY', remarks: 'Mechanical Measurements & Measurements LAB',
        points: [[51,244],[145,244],[145,312],[51,312]] },
      { id: '146', roomNumber: 'MF4', newRoomNumber: 'MWS-104', name: 'MWS-104', type: 'Lab', assignable: true, department: 'Mechanical Engineering', usedFor: 'ME DEPT.',
        points: [[49,168],[145,168],[145,239],[49,239]] },
      { id: '149', roomNumber: 'MS4', newRoomNumber: 'MWS-107', name: 'MWS-107', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CONSULTANCY CELL',
        points: [[216,167],[357,167],[357,240],[216,240]] },
      { id: '150', roomNumber: 'MS3', newRoomNumber: 'MWS-108', name: 'MWS-108', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASROOM & CAED THEORY',
        points: [[216,244],[355,244],[355,314],[216,314]] },
      { id: '151', roomNumber: 'MS2', newRoomNumber: 'MWS-109', name: 'MWS-109', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM & CAED THEORY',
        points: [[215,317],[355,317],[355,381],[215,381]] },
      { id: '152', roomNumber: 'MS1', newRoomNumber: 'MWS-110', name: 'MWS-110', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'CLASSROOM & CAED THEORY',
        points: [[216,385],[355,385],[355,459],[216,459]] },
      { id: '148', roomNumber: 'PG CLASSROOM 3', newRoomNumber: 'MWS-106', name: 'MWS-106', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'INDUSTRY INSTITUTE INTERACTION CELL',
        points: [[88,103],[178,103],[178,159],[88,159]] },
      { id: '147', roomNumber: 'PG CLASSROOM 2', newRoomNumber: 'MWS-105', name: 'MWS-105', type: 'Classroom', assignable: true, department: 'Mechanical Engineering', usedFor: 'PROJECT LAB',
        points: [[[50,31],[120,31],[120,97],[50,97]],[[52,93],[82,93],[82,163],[52,163]]] }
      ]
    },
    ]
  },

  '7':{
    alias: 'Electrical Building',
    depts: ['Electrical and Electronics Engineering'],
    deptColors: {
      'Unassigned':                            '#b0aa9f',
      'Electrical and Electronics Engineering':'#8b5cf6',
    },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/7/floor0-7.png',
      //imageWidth: 303, imageHeight: 550,
      rooms: [
      { id: '155', roomNumber: 'EEE LB 001 A', newRoomNumber: 'EEE-LAB1', name: 'EEE-LAB1', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'COMPUTER LABORATORY - I',
        points: [[44,432],[156,432],[156,504],[44,504]] },
      { id: '156', roomNumber: 'EEE LB 001 B', newRoomNumber: 'EEE-LAB2', name: 'EEE-LAB2', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'COMPUTER LABORATORY- II',
        points: [[45,360],[156,360],[156,432],[45,432]] },
      { id: '157', roomNumber: 'EEE LB 001 C', newRoomNumber: 'EEE-LAB3', name: 'EEE-LAB3', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'ELECTRICAL MACHINES-II LABORATORY / ELECTRICAL CIRCUIT ANALYSIS LABORATORY',
        points: [[46,172],[157,172],[157,359],[46,359]] },
      { id: '158', roomNumber: 'EEE 002', newRoomNumber: 'EEE-RR', name: 'EEE-RR', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM',
        points: [[44,134],[156,134],[156,172],[44,172]] },
      { id: '165', roomNumber: 'EEE LR 009', newRoomNumber: 'EEE-LIB', name: 'EEE-LIB', type: 'Library', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'DEPT. LIBRARY', remarks: 'DEPARTMENT LIBRARY & RECEPTION',
        points: [[188,387],[274,387],[274,452],[188,452]] },
      { id: '164', roomNumber: 'EEE FR 008', newRoomNumber: 'EEE-SR2', name: 'EEE-SR2', type: 'Staff Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF/FACULTY ROOM-2',
        points: [[188,317],[274,317],[274,386],[188,386]] },
      { id: '163', roomNumber: 'EEE HD 007', newRoomNumber: 'EEE-HoD', name: 'EEE-HoD', type: 'HoD ROOM', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'HoD ROOM/OFFICE', remarks: 'HoD ROOM & OFFICE',
        points: [[188,258],[274,258],[274,318],[188,318]] },
      { id: '159', roomNumber: 'EEE LB 003', newRoomNumber: 'EEE-LAB4', name: 'EEE-LAB4', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'RELAY AND HIGH VOLTAGE LABORATORY',
        points: [[44,57],[196,57],[196,135],[44,135]] },
      { id: '160', roomNumber: 'EEE LB 004', newRoomNumber: 'EEE-LAB5', name: 'EEE-LAB5', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'SKILL TRAINING/PG LABORATORY',
        points: [[[196,56],[275,56],[275,154],[196,154]],[[187,134],[204,134],[204,154],[187,154]]] },
      { id: '161', roomNumber: 'EEE 005', newRoomNumber: 'EEE-RR', name: 'EEE-RR', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM-FACULTY',
        points: [[188,155],[274,155],[274,192],[188,192]] },
      { id: '162', roomNumber: 'EEE FR 006', newRoomNumber: 'EEE-SR1', name: 'EEE-SR1', type: 'Staff Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF/FACULTY ROOM-1',
        points: [[187,193],[274,193],[274,258],[187,258]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/7/floor1-7.png',
      //imageWidth: 297, imageHeight: 549,
      rooms: [
      { id: '169', roomNumber: 'EEE LB 101 B', name: 'EEE LB 101 B', type: 'Store Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'STORE ROOM',
        points: [[44,468],[98,468],[98,512],[44,512]] },
      { id: '168', roomNumber: 'EEE LB 101 A', name: 'EEE LB 101 A', type: 'Test Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'TEST ROOM',
        points: [[98,468],[148,468],[148,512],[98,512]] },
      { id: '167', roomNumber: 'EEE LB 101', newRoomNumber: 'EEE-LAB6', name: 'EEE-LAB6', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'ELECTRICAL MACHINES -I LABORATORY / CONTROL SYSTEMS',
        points: [[44,372],[148,372],[148,467],[44,467]] },
      { id: '170', roomNumber: 'EEE LB 102', newRoomNumber: 'EEE-LAB7', name: 'EEE-LAB7', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'COMPUTER LAB',
        points: [[44,317],[148,317],[148,372],[44,372]] },
      { id: '171', roomNumber: 'EEE LB 103', newRoomNumber: 'EEE-LAB8', name: 'EEE-LAB8', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'POWER ELECTRONICS LABORATORY / ANALOG AND DIGITAL CIRCUITS LABORATORY',
        points: [[44,220],[148,220],[148,316],[44,316]] },
      { id: '173', roomNumber: 'EEE LB 105', newRoomNumber: 'EEE-LAB9', name: 'EEE-LAB9', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'COMPUTER LAB',
        points: [[44,119],[148,119],[148,218],[44,218]] },
      { id: '172', roomNumber: 'EEE LB 105', newRoomNumber: 'EEE-LAB10', name: 'EEE-LAB10', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'ENERGY STORAGE LABORATORY /RENEWABLE ENERGY SYSTEMS LABORATORY',
        points: [[44,54],[186,54],[186,118],[44,118]] },
      { id: '174', roomNumber: 'EEE 105A', newRoomNumber: 'EEE-LAB11', name: 'EEE-LAB11', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'PROJECT LABORATORY',
        points: [[[186,54],[260,54],[260,162],[186,162]],[[179,118],[190,118],[190,163],[179,163]]] },
      { id: '175', roomNumber: 'EEE 106', newRoomNumber: 'EEE-RR', name: 'EEE-RR', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM-FACULTY',
        points: [[180,164],[259,164],[259,199],[180,199]] },
      { id: '176', roomNumber: 'EEE FR 107', newRoomNumber: 'EEE-SR3', name: 'EEE-SR3', type: 'Staff Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'FACULTY ROOM', remarks: 'FACULTY ROOM',
        points: [[180,203],[258,203],[258,258],[180,258]] },
      { id: '177', roomNumber: 'EEE RC 108', newRoomNumber: 'EEE-BR', name: 'EEE-BR', type: 'Board Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'BOARD ROOM', remarks: 'BOARD ROOM',
        points: [[179,261],[259,261],[259,313],[179,313]] },
      { id: '178', roomNumber: 'EEE RC 109', newRoomNumber: 'EEE-RD', name: 'EEE-RD', type: 'Research', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'R&D ROOM', remarks: 'VTU RESEARCH CENTER',
        points: [[179,316],[260,316],[260,370],[179,370]] },
      { id: '179', roomNumber: 'EEE FR 110', newRoomNumber: 'EEE-SR4', name: 'EEE-SR4', type: 'Staff Room', assignable: true, department: 'Electrical and Electronics Engineering',
        points: [[180,372],[258,372],[258,417],[180,417]] },
      { id: '180', roomNumber: 'EEE FR 111', newRoomNumber: 'EEE-SR5', name: 'EEE-SR5', type: 'Staff Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'FACULTY ROOM', remarks: 'FACULTY ROOM',
        points: [[180,419],[258,419],[258,462],[180,462]] }
      ]
    },

    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/7/floor2-7.png',
      //imageWidth: 322, imageHeight: 549,
      rooms: [
      { id: '182', roomNumber: 'EEE LH 201', newRoomNumber: 'EEE-CR1', name: 'EEE-CR1', type: 'Classroom', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'CLASSROOM',
        points: [[46,406],[161,406],[161,506],[46,506]] },
      { id: '183', roomNumber: 'EEE TR 202', newRoomNumber: 'EEE-CR2', name: 'EEE-CR2', type: 'Classroom', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'CLASSROOM', remarks: 'TUTORIAL ROOM',
        points: [[45,339],[162,339],[162,405],[45,405]] },
      { id: '184', roomNumber: 'EEE LH 203', newRoomNumber: 'EEE-CR3', name: 'EEE-CR3', type: 'Classroom', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'CLASSROOM',
        points: [[46,261],[162,261],[162,337],[46,337]] },
      { id: '185', roomNumber: 'EEE LH 204', newRoomNumber: 'EEE-CR4', name: 'EEE-CR4', type: 'Classroom', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'CLASSROOM',
        points: [[47,183],[162,183],[162,261],[47,261]] },
      { id: '186', roomNumber: 'EEE LB 205', newRoomNumber: 'EEE-LAB12', name: 'EEE-LAB12', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'INDUSTRY CONNECTED LAB',
        points: [[45,117],[162,117],[162,183],[45,183]] },
      { id: '187', roomNumber: 'EEE LH 206', newRoomNumber: 'EEE-CR5', name: 'EEE-CR5', type: 'Classroom', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'CLASSROOM',
        points: [[45,38],[209,38],[209,116],[45,116]] },
      { id: '188', roomNumber: 'EEE LB 207', newRoomNumber: 'EEE-LAB13', name: 'EEE-LAB13', type: 'Lab', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'LABORATORY', remarks: 'LINEAR INTEGRATED CIRCUITS AND ITS APPLICATION LABORATORY',
        points: [[[210,37],[284,37],[284,139],[210,139]],[[194,119],[217,119],[217,141],[194,141]]] },
      { id: '189', roomNumber: 'EEE LH 208', newRoomNumber: 'EEE-CR6', name: 'EEE-CR6', type: 'Classroom', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'CLASSROOM',
        points: [[197,142],[285,142],[285,239],[197,239]] },
      { id: '190', roomNumber: 'EEE SH 209', newRoomNumber: 'EEE-SH', name: 'EEE-SH', type: 'Seminar Hall', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'SEMINAR HALL',
        points: [[196,243],[284,243],[284,387],[196,387]] },
      { id: '191', roomNumber: 'EEE FR 210', newRoomNumber: 'EEE-SR6', name: 'EEE-SR6', type: 'Staff Room', assignable: true, department: 'Electrical and Electronics Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF/FACULTY ROOM',
        points: [[196,390],[286,390],[286,453],[196,453]] }
      ]
    },

    ]
  },

  '10': {
    alias: 'CD Sagar Building',
    depts: ['Computer Science and Cybersecurity','Biotechnology','Computer Science IoT and Blockchain','Robotics and AI','Centre of Innovation and Learning'],
    deptColors: {
      'Biotechnology':                         '#0ea5e9',
      'Computer Science and Cybersecurity':    '#8b5cf6',
      'Robotics and AI':                       '#16a34a',
      'Computer Science IoT and Blockchain':   '#ca8a04',
      'Centre of Innovation and Learning':     '#b82c29',
      'Unassigned':                            '#b0aa9f',
    },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/10/floor0-10.png',
      //imageWidth: 601, imageHeight: 642,
      rooms: [
      { id: '194', roomNumber: 'CSCYS-LAB1', newRoomNumber: 'CDS 001', name: 'CDS 001', type: 'Lab', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'LAB 1', remarks: 'CSE CYS- LAB 1',
        points: [[102,18],[226,18],[226,172],[102,172]] },
      { id: '195', roomNumber: 'GCR', newRoomNumber: 'CDS 002', name: 'CDS 002', type: 'Common Room', assignable: false, department: null, usedFor: 'COMMON ROOM', remarks: 'GIRLS COMMON ROOM',
        points: [[[88,202],[185,202],[185,326],[88,326]],[[64,255],[101,255],[101,328],[64,328]]] },
      { id: '203', roomNumber: 'CSCYS LAB3', newRoomNumber: 'CDS 010', name: 'CDS 010', type: 'Lab', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'LAB 3 & LAB 4', remarks: 'CSE CYS LAB 2',
        points: [[[65,398],[184,398],[184,454],[65,454]],[[102,437],[184,437],[184,538],[102,538]]] },
      { id: '202', roomNumber: 'CSCYS-LAB 2', newRoomNumber: 'CDS 009', name: 'CDS 009', type: 'Lab', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'LAB 2', remarks: 'CSE CYS LAB 2',
        points: [[186,508],[186,589],[207,597],[234,601],[264,600],[292,596],[308,592],[309,508]] },
      { id: '200', roomNumber: 'CSCYS-HoD', newRoomNumber: 'CDS 007', name: 'CDS 007', type: 'HoD ROOM', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'HoD ROOM',
        points: [[362,488],[362,570],[382,560],[407,540],[426,519],[448,487]] },
      { id: '201', roomNumber: 'CSCYS-Office', newRoomNumber: 'CDS 008', name: 'CDS 008', type: 'Office', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'DEPT OFFICE ROOM',
        points: [[311,487],[311,591],[326,586],[343,580],[358,572],[360,486]] },
      { id: '199', roomNumber: 'CDS SR3', newRoomNumber: 'CDS 006', name: 'CDS 006', type: 'Staff Room', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'FACULTY ROOM',
        points: [[310,414],[476,414],[474,429],[466,452],[458,468],[449,486],[310,486]] },
      { id: '198', roomNumber: 'CDS SR2', newRoomNumber: 'CDS 005', name: 'CDS 005', type: 'Staff Room', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'FACULTY ROOM',
        points: [[310,295],[471,293],[477,318],[481,337],[482,360],[484,378],[480,398],[478,412],[310,412]] },
      { id: '197', roomNumber: 'CDS SR1', newRoomNumber: 'CDS 004', name: 'CDS 004', type: 'Staff Room', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'FACULTY ROOM',
        points: [[310,224],[435,225],[446,238],[458,257],[465,276],[470,292],[311,293]] },
      { id: '4-1-r10', roomNumber: null, name: 'New Room', type: 'Classroom', assignable: true, department: 'Unassigned',
        points: [[229,17],[365,17],[365,175],[229,175]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/10/floor1-10.png',
      //imageWidth: 384, imageHeight: 523,
      rooms: [
      { id: '205', roomNumber: 'CSE-CY', newRoomNumber: 'CDS 101', name: 'CDS 101', type: 'Lab', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'LAB', remarks: 'EMPTY TO BE FURNISHED',
        points: [[42,181],[42,225],[23,224],[23,283],[122,285],[124,181]] },
      { id: '213', roomNumber: 'CY-CR4', newRoomNumber: 'CDS 109', name: 'CDS 109', type: 'Classroom', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'CLASSROOM', remarks: 'FIRST YEAR',
        points: [[22,342],[122,341],[124,399],[22,399]] },
      { id: '212', roomNumber: 'CY-TUT', newRoomNumber: 'CDS 108', name: 'CDS 108', type: 'Classroom', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'TUTORIAL ROOM',
        points: [[53,401],[53,459],[124,461],[124,401]] },
      { id: '211', roomNumber: 'CY-LAB 6', newRoomNumber: 'CDS 107', name: 'CDS 107', type: 'Lab', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'LAB', remarks: 'EMPTY TO BE FURNISHED',
        points: [[126,434],[227,434],[227,502],[212,507],[188,511],[169,511],[150,509],[129,505],[124,501]] },
      { id: '210', roomNumber: 'CY-LAB5', newRoomNumber: 'CDS 106', name: 'CDS 106', type: 'Lab', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'PROJECT LAB',
        points: [[226,416],[340,417],[334,429],[322,446],[305,459],[288,475],[271,485],[253,493],[226,502]] },
      { id: '209', roomNumber: 'CY-CR3', newRoomNumber: 'CDS 105', name: 'CDS 105', type: 'Classroom', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'CLASSROOM',
        points: [[226,355],[366,355],[363,368],[358,381],[352,396],[344,410],[340,416],[228,415]] },
      { id: '208', roomNumber: 'CY-CR2', newRoomNumber: 'CDS 104', name: 'CDS 104', type: 'Classroom', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'CLASSROOM',
        points: [[226,255],[361,255],[367,274],[370,290],[371,309],[370,325],[369,339],[366,357],[227,354]] },
      { id: '207', roomNumber: 'CY CR1', newRoomNumber: 'CDS 103', name: 'CDS 103', type: 'Classroom', assignable: true, department: 'Computer Science and Cybersecurity', usedFor: 'CLASSROOM',
        points: [[227,199],[330,199],[340,208],[348,223],[353,235],[359,253],[227,256]] },
      { id: '206', roomNumber: 'RR(L)', newRoomNumber: 'CDS 102', name: 'CDS 102', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM', remarks: 'RESTROOM(Female)',
        points: [[226,157],[311,157],[312,182],[225,180]] }
      ]
    },
    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/10/floor2-10.png',
      //imageWidth: 384, imageHeight: 513,
      rooms: [
      { id: '215', roomNumber: 'LAB 1/2', newRoomNumber: 'CDS 201', name: 'CDS 201', type: 'Lab', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'LAB-1', remarks: 'CSE-IoT',
        points: [[39,168],[38,214],[19,213],[20,273],[122,275],[122,169]] },
      { id: '223', roomNumber: 'CSE IoT CR4', newRoomNumber: 'CDS 209', name: 'CDS 209', type: 'Classroom', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'CLASSROOM', remarks: 'FIRST YEAR',
        points: [[20,332],[120,331],[122,391],[20,389]] },
      { id: '222', roomNumber: 'CSE-IoT TUT', newRoomNumber: 'CDS 208', name: 'CDS 208', type: 'Classroom', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'CLASSROOM', remarks: 'TUTORIAL ROOM',
        points: [[51,391],[121,391],[122,452],[50,452]] },
      { id: '221', roomNumber: 'CSE LAB 4', newRoomNumber: 'CDS 207', name: 'CDS 207', type: 'Lab', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'LAB', remarks: 'CSE-IoT LAB 3(30 systems)',
        points: [[122,427],[227,426],[226,495],[212,500],[197,503],[180,502],[161,503],[147,501],[132,498],[120,495]] },
      { id: '220', roomNumber: 'CSE-LAB3', newRoomNumber: 'CDS 206', name: 'CDS 206', type: 'Lab', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'PROJECT LAB', remarks: 'EMPTY(TO BE FURNISHED)',
        points: [[226,408],[342,407],[337,419],[324,437],[310,449],[294,461],[278,474],[262,483],[250,489],[238,493],[226,495]] },
      { id: '219', roomNumber: 'CSE IoT CR3', newRoomNumber: 'CDS 205', name: 'CDS 205', type: 'Classroom', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'CLASSROOM -3', remarks: 'CSE IoT',
        points: [[226,346],[367,346],[364,357],[362,369],[356,381],[350,395],[346,403],[342,407],[226,407]] },
      { id: '218', roomNumber: 'CSE-IoT CR2', newRoomNumber: 'CDS 204', name: 'CDS 204', type: 'Classroom', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'CLASSROOM 2', remarks: 'CSE-IoT',
        points: [[226,244],[361,244],[367,261],[370,275],[372,292],[371,307],[372,324],[370,338],[367,345],[226,347]] },
      { id: '217', roomNumber: 'CSE-IoT CR1', newRoomNumber: 'CDS 203', name: 'CDS 203', type: 'Classroom', assignable: true, department: 'Computer Science IoT and Blockchain', usedFor: 'CLASSROOM 1', remarks: 'CSE-IoT',
        points: [[226,187],[331,187],[340,196],[348,211],[354,224],[359,237],[361,245],[226,243]] },
      { id: '216', roomNumber: 'RR(G)', newRoomNumber: 'CDS 202', name: 'CDS 202', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM(Gents)',
        points: [[226,145],[314,145],[314,169],[226,167]] }
      ]
    },
    {
      floor: 3, label: '3rd Floor', digitized: true,
      backgroundImage: 'floorplans/10/floor3-10.png',
      //imageWidth: 384, imageHeight: 514,
      rooms: [
      { id: '225', roomNumber: 'BT 301', newRoomNumber: 'BT LAB1', name: 'BT LAB 1', type: 'Lab', assignable: true, department: 'Biotechnology', usedFor: 'BIOINFORMATICS LABORATORY',
        points: [[35,169],[116,172],[118,277],[14,277],[14,216],[34,215]] },
      { id: '233', roomNumber: 'BT 308', newRoomNumber: 'BT CR2', name: 'BT CR2', type: 'Classroom', assignable: true, department: 'Biotechnology', usedFor: 'BT CR2',
        points: [[15,333],[116,334],[117,392],[15,392]] },
      { id: '232', roomNumber: 'BT 307', newRoomNumber: 'BT CR1', name: 'BT CR1', type: 'Classroom', assignable: true, department: 'Biotechnology', usedFor: 'CLASSROOM',
        points: [[46,394],[46,455],[114,455],[116,393]] },
      { id: '231', roomNumber: 'BT 306', newRoomNumber: 'BT SR2', name: 'BT SR2', type: 'Staff Room', assignable: true, department: 'Biotechnology', usedFor: 'STAFF ROOM',
        points: [[116,497],[127,501],[143,502],[164,505],[183,505],[202,503],[218,499],[220,496],[222,425],[117,427]] },
      { id: '230', roomNumber: 'BT 305', newRoomNumber: 'BT SR1', name: 'BT SR1', type: 'Staff Room', assignable: true, department: 'Biotechnology', usedFor: 'STAFF ROOM',
        points: [[224,497],[266,481],[290,465],[306,450],[324,433],[333,418],[338,408],[220,411]] },
      { id: '229', roomNumber: 'BT 304', newRoomNumber: 'BT LAB 4', name: 'BT LAB 4', type: 'Lab', assignable: true, department: 'Biotechnology', usedFor: 'Microbiology/ Upsteam Processing Laboratory',
        points: [[220,349],[361,349],[360,356],[354,374],[350,385],[347,393],[341,403],[338,410],[220,407]] },
      { id: '228', roomNumber: 'BT 303', newRoomNumber: 'BT LAB3', name: 'BT LAB3', type: 'Lab', assignable: true, department: 'Biotechnology', usedFor: 'Cell and Molecular Biology/ Genetic Engineering and Immunotechology Laboratory',
        points: [[221,249],[357,247],[361,258],[364,273],[366,286],[366,301],[367,313],[364,332],[362,345],[361,347],[221,348]] },
      { id: '227', roomNumber: 'BT 302', newRoomNumber: 'BT LAB2', name: 'BT LAB2', type: 'Lab', assignable: true, department: 'Biotechnology', usedFor: 'PLANT TISSUE CULTURE LABORATORY',
        points: [[221,189],[326,189],[333,199],[340,211],[348,223],[354,237],[358,245],[222,247]] },
      { id: '226', roomNumber: 'BT 301 A', newRoomNumber: 'RR(F)', name: 'RR(F)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM (F)', remarks: 'RESTROOM FOR FEMALE',
        points: [[218,149],[306,147],[307,172],[220,171]] }
      ]
    },
    {
      floor: 4, label: '4th Floor', digitized: true,
      backgroundImage: 'floorplans/10/floor4-10.png',
      //imageWidth: 454, imageHeight: 523,
      rooms: [
      { id: '239', roomNumber: 'CIL 004', newRoomNumber: 'CIL TR1', name: 'CIL TR1', type: 'Training Room', assignable: true, department: 'Centre of Innovation and Learning', usedFor: 'TRAINING ROOM', remarks: '50 SEATING CAPACITY WITH BENCHES',
        points: [[268,188],[395,189],[406,202],[414,216],[425,233],[431,248],[436,264],[440,287],[440,310],[439,330],[436,346],[434,352],[268,349]] },
      { id: '240', roomNumber: 'CIL 005', newRoomNumber: 'CIL TR2', name: 'CIL TR2', type: 'Training Room', assignable: true, department: 'Centre of Innovation and Learning', usedFor: 'TRAINING ROOM', remarks: '60 SEATING CAPACITY WITH BENCHES',
        points: [[268,351],[269,501],[292,495],[308,489],[326,481],[347,468],[365,455],[380,443],[391,431],[404,417],[414,400],[423,385],[430,370],[434,357],[436,349]] },
      { id: '241', roomNumber: 'CIL 006', newRoomNumber: 'CIL TR3', name: 'CIL TR3', type: 'Lab', assignable: true, department: 'Centre of Innovation and Learning', usedFor: 'COMPUTER LAB',
        points: [[144,457],[60,458],[61,394],[144,395]] },
      { id: '242', roomNumber: 'CIL 007', newRoomNumber: 'CIL TR4', name: 'CIL TR4', type: 'Training Room', assignable: true, department: 'Centre of Innovation and Learning', usedFor: 'TRAINING ROOM', remarks: '30 SEATING CAPACITY WITH BENCHES',
        points: [[24,335],[144,335],[144,394],[24,394]] },
      { id: '235', roomNumber: 'CIL 001', newRoomNumber: 'CIL OFF', name: 'CIL OFF', type: 'Office', assignable: true, department: 'Centre of Innovation and Learning', usedFor: 'ADMINSITRATIVE OFFICE',
        points: [[24,275],[144,277],[144,171],[46,169],[46,215],[24,213]] },
      { id: '236', roomNumber: 'CIL 002', newRoomNumber: 'CIL BR', name: 'CIL BR', type: 'Board Room', assignable: true, department: 'Centre of Innovation and Learning', usedFor: 'BOARD ROOM',
        points: [[164,147],[164,170],[248,171],[247,147]] },
      { id: '237', roomNumber: 'CIL 003', newRoomNumber: 'RR (F)', name: 'RR (F)', type: 'Facilities', assignable: false, department: null, usedFor: 'WASHROOM (W)',
        points: [[268,146],[323,146],[323,168],[268,168]] },
      { id: '238', roomNumber: 'CIL 003A', newRoomNumber: 'RR (M)', name: 'RR (M)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM (M)',
        points: [[322,145],[372,145],[372,171],[322,171]] }
      ]
    },
    {
      floor: 5, label: '5th Floor', digitized: true,
      backgroundImage: 'floorplans/10/floor5-10.png',
      //imageWidth: 405, imageHeight: 547,
      rooms: [
      { id: '252', roomNumber: 'BT 508', newRoomNumber: 'BT TCLAB', name: 'BT TCLAB', type: 'Lab', assignable: true, department: 'Biotechnology',
        points: [[22,361],[21,418],[54,419],[54,485],[127,486],[129,361]] },
      { id: '251', roomNumber: 'BT 507', newRoomNumber: 'BT TCLAB', name: 'BT TCLAB', type: 'Lab', assignable: true, department: 'Biotechnology',
        points: [[128,458],[238,457],[238,530],[228,534],[216,536],[204,538],[191,538],[180,539],[168,537],[154,535],[145,534],[138,533],[129,529]] },
      { id: '250', roomNumber: 'BT 506', newRoomNumber: 'BT SR4', name: 'BT SR4', type: 'Staff Room', assignable: true, department: 'Biotechnology',
        points: [[238,439],[238,531],[250,527],[262,524],[274,517],[288,510],[298,502],[309,496],[323,485],[335,470],[348,457],[360,439]] },
      { id: '249', roomNumber: 'BT 505', newRoomNumber: 'BT LAB7', name: 'BT LAB7', type: 'Lab', assignable: true, department: 'Biotechnology',
        points: [[236,374],[384,374],[382,385],[380,396],[377,408],[370,418],[366,429],[360,441],[238,437]] },
      { id: '248', roomNumber: 'BT 504', newRoomNumber: 'BT LAB 6', name: 'BT LAB6', type: 'Lab', assignable: true, department: 'Biotechnology', usedFor: 'BIOTECHNOLOGY FINISHING SCHOOL',
        points: [[239,268],[379,267],[382,275],[388,292],[389,313],[390,325],[389,341],[389,354],[388,363],[385,373],[237,375]] },
      { id: '247', roomNumber: 'BT-503', newRoomNumber: 'BT LAB5', name: 'BT LAB5', type: 'Lab', assignable: true, department: 'Biotechnology', usedFor: 'Bioanalytical Laboratory/ Computational Biology and Simulation Laboratory',
        points: [[236,207],[349,207],[356,217],[363,228],[370,240],[376,255],[380,266],[238,263]] },
      { id: '244', roomNumber: 'BT 501', newRoomNumber: 'BT HoD/OFFICE', name: 'BT HoD/OFFICE', type: 'Office', assignable: true, department: 'Biotechnology', usedFor: 'Department Office, HOD and Staff Room',
        points: [[40,188],[42,235],[22,235],[22,297],[129,298],[128,188]] },
      { id: '245', roomNumber: 'BT 502 A', newRoomNumber: 'RR (F)', name: 'RR (F)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM (F)',
        points: [[236,165],[284,164],[285,188],[237,187]] },
      { id: '246', roomNumber: 'BT 502A', newRoomNumber: 'RR (M)', name: 'RR (M)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM (M)',
        points: [[286,163],[328,164],[329,187],[286,189]] }
      ]
    },

    ]
  },

  '17':{
    alias: 'Electronics Block',
    depts: ['Electronics and Communication Engineering', 'Electronics and Telecommunication Engineering'],
    deptColors: {
      'Unassigned':                                     '#b0aa9f',
      'Electronics and Communication Engineering':      '#1616bf',
      'Electronics and Telecommunication Engineering':  '#0ea5e9',
    },
    floors: [
    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/17/floor2-17.png',
      imageWidth: 259, imageHeight: 551,
      rooms: [
      { id: '17219', roomNumber: '17219', name: 'EC-LAB1', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY', remarks: 'SIMULATION LAB 2',
        points: [[26,16],[111,16],[111,74],[26,74]] },
      { id: '17201', roomNumber: '17201', name: 'EC-LAB3', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY', remarks: 'DIGITAL & NETWORKING LAB 1',
        points: [[26,77],[110,77],[110,136],[26,136]] },
      { id: '17202', roomNumber: '17202', name: 'EC-LAB3', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY', remarks: 'DIGITAL & NETWORKING LAB 1',
        points: [[26,138],[110,138],[110,195],[26,195]] },
      { id: '17203', roomNumber: '17203', name: 'EC-SR1', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM',
        points: [[26,196],[112,196],[112,286],[26,286]] },
      { id: '17204', roomNumber: '17204', name: 'EC-SR2', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM',
        points: [[25,286],[110,286],[110,343],[25,343]] },
      { id: '17205', roomNumber: '17205', name: 'EC-SR3', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM',
        points: [[25,349],[111,349],[111,406],[25,406]] },
      { id: '17206', roomNumber: '17206', name: 'EC-SR4', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM',
        points: [[26,409],[111,409],[111,467],[26,467]] },
      { id: '17216', roomNumber: '17216', name: 'EC-LAB9', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY',
        points: [[134,468],[217,468],[217,525],[134,525]] },
      { id: '17215', roomNumber: '17215', name: 'EC-LAB8', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY',
        points: [[134,407],[217,407],[217,465],[134,465]] },
      { id: '17214', roomNumber: '17214', name: 'EC-LAB7', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY',
        points: [[132,347],[218,347],[218,407],[132,407]] },
      { id: '17209', roomNumber: '17209', name: 'EC-LAB5', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY',
        points: [[132,137],[216,137],[216,194],[132,194]] },
      { id: '17221', roomNumber: '17221', name: 'EC-BR/LIB', type: 'Library', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LIBRARY',
        points: [[132,77],[217,77],[217,135],[132,135]] },
      { id: '17220', roomNumber: '17220', name: 'EC-R&D', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY',
        points: [[134,13],[216,13],[216,74],[134,74]] },
      { id: '17207', roomNumber: '17207', name: 'EC-LAB4', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY',
        points: [[178,196],[216,196],[216,208],[234,224],[177,224]] },
      { id: '17209A', roomNumber: '17209A', name: 'EC-LAB6', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY',
        points: [[183,227],[233,227],[233,255],[182,256]] },
      { id: '17213', roomNumber: '17213', name: 'EC-SR6', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM',
        points: [[176,316],[233,313],[225,332],[224,343],[177,345]] },
      { id: '17210', roomNumber: '17210', name: 'EC-SR5', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM',
        points: [[183,288],[205,288],[205,314],[183,314]] },
      { id: '17212', roomNumber: '17212', name: 'EC-RR(G)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM (MEN)',
        points: [[24,466],[112,466],[112,497],[24,497]] },
      { id: '17211', roomNumber: '17211', name: 'EC-RR(F)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM (WOMEN)',
        points: [[24,496],[111,496],[111,527],[24,527]] },
      { id: '17208', roomNumber: '17208', name: 'EC-HoD/Dept OFF', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'HoD ROOM',
        points: [[206,258],[233,258],[233,313],[206,313]] }
      ]
    },
    {
      floor: 3, label: '3rd Floor', digitized: true,
      backgroundImage: 'floorplans/17/floor3-17.png',
      imageWidth: 256, imageHeight: 524,
      rooms: [
      { id: '17307', roomNumber: '17307', name: 'EC-SR7', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF ROOM-11',
        points: [[39,22],[117,22],[117,79],[39,79]] },
      { id: '17308', roomNumber: '17308', name: 'EC-CR1', type: 'Classroom', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'CLASSROOM', remarks: 'CLASSROOM-1',
        points: [[39,80],[117,80],[117,137],[39,137]] },
      { id: '17309', roomNumber: '17309', name: 'EC-CR2', type: 'Classroom', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'CLASSROOM', remarks: 'CLASSROOM-2',
        points: [[39,140],[116,140],[116,191],[39,191]] },
      { id: '17310', roomNumber: '17310', name: 'EC-CR3', type: 'Classroom', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'CLASSROOM', remarks: 'CLASSROOM-3',
        points: [[37,193],[116,193],[116,277],[37,277]] },
      { id: '17311', roomNumber: '17311', name: 'EC-SR8', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF ROOM-12',
        points: [[38,279],[116,279],[116,333],[38,333]] },
      { id: '17312', roomNumber: '17312', name: 'EC-CR4', type: 'Classroom', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'CLASSROOM', remarks: 'CLASSROOM-4',
        points: [[38,334],[119,334],[119,391],[38,391]] },
      { id: '17313A', roomNumber: '17313A', name: 'EC-CR5', type: 'Classroom', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'CLASSROOM', remarks: 'PG/M.Tech CLASSROOM-1 / TUTORIAL ROOM-1',
        points: [[38,392],[118,392],[118,447],[38,447]] },
      { id: '17313B', roomNumber: '17313B', name: 'EC-SR9', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF ROOM-13',
        points: [[38,447],[118,447],[118,505],[38,505]] },
      { id: '17313C', roomNumber: '17313C', name: 'EC-CR6', type: 'Classroom', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'CLASSROOM', remarks: 'M.Tech CLASSROOM-2',
        points: [[139,449],[218,449],[218,504],[139,504]] },
      { id: '17302', roomNumber: '17302', name: 'EC-LAB10', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY', remarks: 'VLSI LAB-I',
        points: [[138,391],[217,391],[217,447],[138,447]] },
      { id: '17303', roomNumber: '17303', name: 'EC-LAB11', type: 'Lab', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'LABORATORY', remarks: 'VLSI LAB-II',
        points: [[138,336],[218,336],[218,390],[138,390]] },
      { id: '17304', roomNumber: '17304', name: 'EC-SR10', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF ROOM-8',
        points: [[139,137],[219,137],[219,192],[139,192]] },
      { id: '17305', roomNumber: '17305', name: 'EC-SR11', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF ROOM-9',
        points: [[139,80],[218,80],[218,137],[139,137]] },
      { id: '17306', roomNumber: '17306', name: 'EC-SR12', type: 'Office', assignable: true, department: 'Electronics and Communication Engineering', usedFor: 'FACULTY ROOM', remarks: 'STAFF ROOM-10',
        points: [[139,22],[219,22],[219,78],[139,78]] }
      ]
    },
    {
      floor: 4, label: '4th Floor', digitized: true,
      backgroundImage: 'floorplans/17/floor4-17.png',
      imageWidth: 266, imageHeight: 534,
      rooms: [
      { id: '17412', roomNumber: '17412', name: 'EC-CR7', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CLASSROOM-6',
        points: [[38,16],[119,16],[119,74],[38,74]] },
      { id: '17413', roomNumber: '17413', name: 'EC-CR8', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CLASSROOM-7',
        points: [[39,76],[119,76],[119,132],[39,132]] },
      { id: '17414', roomNumber: '17414', name: 'EC-CR9', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CLASSROOM-8',
        points: [[39,134],[119,134],[119,190],[39,190]] },
      { id: '17416', roomNumber: '17416', name: 'EC-LAB12', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'MEITY-C2S-EDA LAB (VLSI TRAINING CENTER)',
        points: [[38,190],[119,190],[119,276],[38,276]] },
      { id: '17417', roomNumber: '17417', name: 'EC-CR10', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CLASSROOM-9',
        points: [[38,279],[120,279],[120,337],[38,337]] },
      { id: '17418', roomNumber: '17418', name: 'EC-CR(B)', type: 'Common Room', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'BOYS COMMON ROOM',
        points: [[38,335],[119,335],[119,394],[38,394]] },
      { id: '17419', roomNumber: '17419', name: 'EC-CR11', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CLASSROOM-10 / TUTORIAL ROOM-2',
        points: [[37,393],[121,393],[121,451],[37,451]] },
      { id: '17420', roomNumber: '17420', name: 'EC-CR12', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CLASSROOM-11 / TUTORIAL ROOM-3',
        points: [[38,452],[121,452],[121,508],[38,508]] },
      { id: 'TE415A', roomNumber: 'TE415A', name: 'TC-LAB(I)', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ZESTY BEANZ - INDUSTRY ON CAMPUS',
        points: [[140,453],[223,453],[223,509],[140,509]] },
      { id: 'TE415', roomNumber: 'TE415', name: 'TC-SR5', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ASSOCIATE PROFESSORS ROOM',
        points: [[141,394],[225,394],[225,452],[141,452]] },
      { id: 'TE409', roomNumber: 'TE409', name: 'TC-SR4', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ASSISTANT PROFESSORS ROOM',
        points: [[141,336],[223,336],[223,392],[141,392]] },
      { id: '17405', roomNumber: '17405', name: 'EC-SR13', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'STAFF ROOM-14',
        points: [[[185,307],[228,307],[228,333],[185,333]],[[223,306],[240,305],[228,326]]] },
      { id: 'TE408', roomNumber: 'TE408', name: 'TC-SR3', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ASSISTANT PROFESSORS ROOM',
        points: [[186,220],[238,220],[238,248],[186,248]] },
      { id: 'TE406', roomNumber: 'TE406', name: 'TC-SR2', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ASSISTANT PROFESSORS ROOM',
        points: [[184,193],[222,192],[223,203],[239,217],[184,218]] },
      { id: '17403', roomNumber: '17403', name: 'EC-CR12', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CLASSROOM-5',
        points: [[142,134],[224,134],[224,190],[142,190]] },
      { id: 'TE407', roomNumber: 'TE407', name: 'TC-LIB', type: 'Library', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'DEPARTMENT LIBRARY, CLUB/PROFESSIONAL BODY ACTIVITIES',
        points: [[141,75],[224,75],[224,134],[141,134]] },
      { id: 'TE404', roomNumber: 'TE404', name: 'TC-SR1', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ASSOCIATE PROFESSOR ROOM',
        points: [[140,16],[224,16],[224,74],[140,74]] }
      ]
    },
    {
      floor: 5, label: '5th Floor', digitized: true,
      backgroundImage: 'floorplans/17/floor5-17.png',
      imageWidth: 261, imageHeight: 543,
      rooms: [
      { id: 'TE506', roomNumber: 'TE506', name: 'TC-CR1', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'UG CLASSROOM',
        points: [[36,26],[121,26],[121,81],[36,81]] },
      { id: 'TE507', roomNumber: 'TE507', name: 'TC-CR2', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'UG CLASSROOM',
        points: [[39,84],[119,84],[119,140],[39,140]] },
      { id: 'TE508', roomNumber: 'TE508', name: 'TC-COE', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'SPACE TECHNOLOGY CELL',
        points: [[38,142],[119,142],[119,198],[38,198]] },
      { id: 'TE509', roomNumber: 'TE509', name: 'TCE-LAB1', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'CMOS VLSI LAB, IIRS/ISRO DSCE NODAL CENTER',
        points: [[38,199],[119,199],[119,289],[38,289]] },
      { id: 'TE510', roomNumber: 'TE510', name: 'TCE-LAB2', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ANALOG ELECTRONIC CIRCUIT LAB',
        points: [[36,288],[119,288],[119,345],[36,345]] },
      { id: 'TE511', roomNumber: 'TE511', name: 'TCE-LAB3', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'DSDV AND WIRELESS COMMUNICATION & 5G NETWORK LAB',
        points: [[36,346],[119,346],[119,402],[36,402]] },
      { id: 'TE512', roomNumber: 'TE512', name: 'TC-R&D', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'VTU RESEARCH LAB',
        points: [[36,404],[120,404],[120,463],[36,463]] },
      { id: 'TE513', roomNumber: 'TE513', name: 'TCE-LAB4', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ABILITY ENHANCEMENT & CCN LAB',
        points: [[36,465],[120,465],[120,518],[36,518]] },
      { id: 'TE513A', roomNumber: 'TE513A', name: 'TCE-LAB5', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'PROJECT LAB',
        points: [[143,464],[223,464],[223,520],[143,520]] },
      { id: 'TE514', roomNumber: 'TE514', name: 'TCE-LAB6', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'MICRO CONTROLLER & DIGITAL SIGNAL PROCESSING LAB',
        points: [[140,405],[224,405],[224,462],[140,462]] },
      { id: 'TE515', roomNumber: 'TE515', name: 'TCE-LAB7', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'MICROWAVE AND ANTENNA LAB',
        points: [[140,345],[225,345],[225,403],[140,403]] },
      { id: 'TE516', roomNumber: 'TE516', name: 'TCE-LAB8', type: 'Lab', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'DIGITAL COMMUNICATION LAB',
        points: [[[185,315],[229,315],[229,343],[185,343]],[[218,313],[240,313],[226,338]]] },
      { id: 'TE501', roomNumber: 'TE501', name: 'TCE-CR3', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'UG CLASSROOM',
        points: [[187,291],[212,291],[212,316],[187,316]] },
      { id: 'TE502', roomNumber: 'TE502', name: 'TCE-CR4', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'UG CLASSROOM',
        points: [[211,259],[240,259],[240,312],[211,312]] },
      { id: 'TE503', roomNumber: 'TE503', name: 'TCE-CR5', type: 'Classroom', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'UG CLASSROOM',
        points: [[187,228],[239,228],[239,259],[187,259]] },
      { id: 'TE504A', roomNumber: 'TE504A', name: 'TC-SR6', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'ASSOCIATE PROFESSOR ROOM',
        points: [[[185,201],[222,201],[222,228],[185,228]],[[219,210],[242,228],[212,226]]] },
      { id: 'TE504B', roomNumber: 'TE504B', name: 'TC-SR7', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'PROFESSOR ROOM',
        points: [[143,143],[224,143],[224,200],[143,200]] },
      { id: 'TE505A', roomNumber: 'TE505A', name: 'TCE-HoD', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'HoD ROOM',
        points: [[140,82],[224,82],[224,143],[140,143]] },
      { id: 'TE505B', roomNumber: 'TE505B', name: 'TCE-DEPT. OFF', type: 'Office', assignable: true, department: 'Electronics and Telecommunication Engineering', usedFor: 'DEPARTMENT OFFICE',
        points: [[140,24],[222,24],[222,80],[140,80]] }
      ]
    },
    ]
  },

  '18':{
    alias: 'Computer Science Block',
    depts: ['Computer Science Engineering','Information Security','Artificial Intelligence and Machine Learning'],
    deptColors: {
      'Unassigned':                   '#b0aa9f',
      'Computer Science Engineering': '#0ea5e9',
      'Information Security':         '#8b5cf6',
      'Artificial Intelligence and Machine Learning':'#2ea01f',
      },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/18/floor0-18.png',
      imageWidth: 485, imageHeight: 526,
      rooms: [
      { id: '5', roomNumber: 'CSE-NB 002', name: 'CSE-NB 002', type: 'Classroom', assignable: true, department: 'Computer Science Engineering', usedFor: 'CLASSROOM',
        points: [[54,255],[185,255],[185,442],[54,442]] },
      { id: '4', roomNumber: 'CSE-NB 001', name: 'CSE-NB 001', type: 'Classroom', assignable: true, department: 'Computer Science Engineering', usedFor: 'CLASSROOM',
        points: [[316,249],[442,249],[442,441],[316,441]] },
      { id: '7', roomNumber: 'UPS-R1', name: 'UPS-R1', type: 'Facilities', assignable: false, department: null, usedFor: 'UPS ROOM',
        points: [[254,376],[313,376],[313,443],[254,443]] },
      { id: '8', roomNumber: 'CSE-NB-ISE', name: 'CSE-NB-ISE', type: 'Staff Room', assignable: true, department: 'Information Security', usedFor: 'STAFF ROOM',
        points: [[72,0],[150,0],[150,100],[72,100]] },
      { id: '9', roomNumber: 'CSE-NB-ISE', name: 'CSE-NB-ISE', type: 'Staff Room', assignable: true, department: 'Information Security', usedFor: 'STAFF',
        points: [[214,0],[287,0],[287,99],[214,99]] },
      { id: '6', roomNumber: 'CSE-RR(M)', name: 'CSE-RR(M)', type: 'Restroom', assignable: false, department: null, usedFor: 'RESTROOM',
        points: [[339,30],[444,30],[444,179],[339,179]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/18/floor1-18.png',
      imageWidth: 289, imageHeight: 566,
      rooms: [
      { id: '14', roomNumber: 'NO ROOM NUMBER', name: 'RESTROOM (F)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM',
        points: [[203,372],[265,372],[265,466],[203,466]] },
      { id: '15', roomNumber: 'NO ROOM NUMBER', name: 'RESTROOM (F)', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM',
        points: [[203,472],[266,472],[266,552],[203,552]] },
      { id: '11', roomNumber: 'AIML NB-103', name: 'AIML NB-103', type: 'Classroom', assignable: true, department: 'Artificial Intelligence and Machine Learning', usedFor: 'CLASSROOM',
        points: [[33,48],[107,48],[107,280],[33,280]] },
      { id: '12', roomNumber: 'AIML NB-102', name: 'AIML NB-102', type: 'Classroom', assignable: true, department: 'Artificial Intelligence and Machine Learning', usedFor: 'CLASSROOM',
        points: [[112,48],[185,48],[185,280],[112,280]] },
      { id: '13', roomNumber: 'AIML NB-101', name: 'AIML NB-101', type: 'Classroom', assignable: true, department: 'Artificial Intelligence and Machine Learning', usedFor: 'CLASSROOM',
        points: [[190,47],[265,47],[265,279],[190,279]] }
      ]
    },
    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/18/floor2-18.png',
      imageWidth: 467, imageHeight: 557,
      rooms: [
      { id: '17', roomNumber: 'NB 201', name: 'NB 201', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[187,25],[267,25],[267,152],[187,152]] },
      { id: '18', roomNumber: 'NB 202', name: 'NB 202', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[271,27],[350,27],[350,152],[271,152]] },
      { id: '19', roomNumber: 'NB 204', name: 'NB 204', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[354,27],[438,27],[438,155],[354,155]] },
      { id: '20', roomNumber: 'NB-204', name: 'NB-204', type: 'Staff Room', assignable: true, department: 'Computer Science Engineering', usedFor: 'STAFF ROOM',
        points: [[369,199],[440,199],[440,272],[369,272]] }
      ]
    },
    {
      floor: 3, label: '3rd Floor', digitized: true,
      backgroundImage: 'floorplans/18/floor3-18.png',
      imageWidth: 491, imageHeight: 555,
      rooms: [
      { id: '22', roomNumber: 'NB 301', name: 'NB 301', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[180,29],[268,29],[268,158],[180,158]] },
      { id: '23', roomNumber: 'NB 302', name: 'NB 302', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[273,29],[361,29],[361,158],[273,158]] },
      { id: '24', roomNumber: 'NB 303', name: 'NB 303', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[369,29],[460,29],[460,157],[369,157]] },
      { id: '26', roomNumber: 'NB 305', name: 'NB 305', type: 'Board Room', assignable: true, department: 'Computer Science Engineering', usedFor: 'BOARD ROOM',
        points: [[[384,285],[462,285],[462,320],[384,320]],[[381,211],[411,211],[411,282],[381,282]],[[393,208],[423,208],[423,224],[393,224]],[[382,207],[401,207],[401,221],[382,221]]] },
      { id: '25', roomNumber: 'NB 304', name: 'NB 304', type: 'HoD Room', assignable: true, department: 'Computer Science Engineering', usedFor: 'HoD ROOM',
        points: [[[416,227],[461,227],[461,282],[416,282]],[[424,207],[460,207],[460,235],[424,235]]] }
      ]
    },
    {
      floor: 4, label: '4th Floor', digitized: true,
      backgroundImage: 'floorplans/18/floor4-18.png',
      imageWidth: 499, imageHeight: 524,
      rooms: [
      { id: '29', roomNumber: 'NB 401', name: 'NB 401', type: 'Classroom', assignable: true, department: 'Computer Science Engineering', usedFor: 'CLASSROOM',
        points: [[80,41],[197,41],[197,244],[80,244]] },
      { id: '30', roomNumber: 'NB 402', name: 'NB 402', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY', remarks: 'Programming Space (Skill development)',
        points: [[202,43],[324,43],[324,245],[202,245]] },
      { id: '31', roomNumber: 'NB 403', name: 'NB 403', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'PROGRAMMING SPACE (SKILL DEVELOPMENT)',
        points: [[327,44],[449,44],[449,243],[327,243]] },
      { id: '32', roomNumber: 'NB 404', name: 'NB 404', type: 'Staff Room', assignable: true, department: 'Computer Science Engineering', usedFor: 'STAFF ROOM',
        points: [[350,321],[452,321],[452,438],[350,438]] }
      ]
    },
    {
      floor: 5, label: '5th Floor', digitized: true,
      backgroundImage: 'floorplans/18/floor5-18.png',
      imageWidth: 535, imageHeight: 499,
      rooms: [
      { id: '37', roomNumber: 'AIML NB 504', name: 'AIML NB 504', type: 'HoD Room', assignable: true, department: 'Artificial Intelligence and Machine Learning', usedFor: 'HoD CABIN/ DEPT OFF',
        points: [[376,311],[484,311],[484,420],[376,420]] },
      { id: '34', roomNumber: 'AIML NB 501', name: 'AIML NB 501', type: 'Lab', assignable: true, department: 'Artificial Intelligence and Machine Learning',
        points: [[82,41],[210,41],[210,234],[82,234]] },
      { id: '35', roomNumber: 'AIML NB 502', name: 'AIML NB 502', type: 'Lab', assignable: true, department: 'Artificial Intelligence and Machine Learning', usedFor: 'laboratory',
        points: [[215,41],[346,41],[346,233],[215,233]] },
      { id: '36', roomNumber: 'AIML NB 503', name: 'AIML NB 503', type: 'Lab', assignable: true, department: 'Artificial Intelligence and Machine Learning', usedFor: 'LABORATORY',
        points: [[351,43],[488,43],[488,235],[351,235]] }
      ]
    },
    ]
  },

  '19':{
    alias: 'Computer Science Block',
    depts: ['Computer Science Engineering','Information Security','Artificial Intelligence and Machine Learning', 'Physics'],
    deptColors: {
      'Unassigned':                   '#b0aa9f',
      'Computer Science Engineering': '#0ea5e9',
      'Information Security':         '#8b5cf6',
      'Artificial Intelligence and Machine Learning':'#2ea01f',
      'Physics':                      '#f97316',
      },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/19/floor0-19.png',
      imageWidth: 535, imageHeight: 372,
      rooms: [
      { id: '49', roomNumber: 'PHY 009', name: 'PHY 009', type: 'Staff Room', assignable: true, department: 'Physics', usedFor: 'STAFF ROOM',
        points: [[68,32],[143,32],[143,136],[68,136]] },
      { id: '41', roomNumber: 'ISE 001', name: 'ISE 001', type: 'Classroom', assignable: true, department: 'Information Security', usedFor: 'CLASSROOM',
        points: [[144,31],[299,31],[299,136],[144,136]] },
      { id: '48', roomNumber: 'PHY 008', name: 'PHY 008', type: 'Staff Room', assignable: true, department: 'Physics', usedFor: 'STAFF ROOM',
        points: [[300,31],[372,31],[372,136],[300,136]] },
      { id: '44', roomNumber: 'PHY 004', name: 'PHY 004', type: 'Lab', assignable: true, department: 'Physics', usedFor: 'LABORATORY',
        points: [[432,31],[500,31],[500,201],[432,201]] },
      { id: '47', roomNumber: 'PHY 007', name: 'PHY 007', type: 'HoD Room', assignable: true, department: 'Physics', usedFor: 'HoD ROOM',
        points: [[70,162],[115,162],[115,223],[70,223]] },
      { id: '42', roomNumber: 'PHY 002', name: 'PHY 002', type: 'Lab', assignable: true, department: 'Physics', usedFor: 'LABORATORY',
        points: [[141,224],[285,224],[285,327],[141,327]] },
      { id: '43', roomNumber: 'PHY 003', name: 'PHY 003', type: 'Lab', assignable: true, department: 'Physics', usedFor: 'LABORATORY',
        points: [[286,223],[428,223],[428,331],[286,331]] },
      { id: '46', roomNumber: 'PHY 006', name: 'PHY 006', type: 'Store Room', assignable: true, department: 'Physics', usedFor: 'STORE ROOM',
        points: [[69,224],[138,224],[138,329],[69,329]] },
      { id: '45', roomNumber: 'PHY 005', name: 'PHY 005', type: 'Lab', assignable: true, department: 'Physics', usedFor: 'R&D LABORATORY',
        points: [[431,201],[500,201],[500,331],[431,331]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/19/floor1-19.png',
      imageWidth: 535, imageHeight: 505,
      rooms: [
      { id: '57', roomNumber: 'ISE 107', name: 'ISE 107', type: 'Lab', assignable: true, department: 'Information Security', usedFor: 'LABORATORY',
        points: [[60,219],[208,219],[208,377],[60,377]] },
      { id: '56', roomNumber: 'CSE 106', name: 'CSE 106', type: 'Classroom', assignable: true, department: 'Computer Science Engineering', usedFor: 'CLASSROOM',
        points: [[212,239],[368,239],[368,377],[212,377]] },
      { id: '50', roomNumber: null, name: 'Girls Common Room', type: 'Facilities', assignable: false, department: null, usedFor: 'COMMON ROOM',
        points: [[[58,9],[187,9],[187,191],[58,191]],[[165,9],[214,9],[214,148],[165,148]]] },
      { id: '4-1-r4', roomNumber: null, name: 'New Room', type: 'Classroom', assignable: true, department: 'Unassigned',
        points: [[[214,9],[298,9],[296,149],[216,149]],[[264,7],[348,7],[348,149],[264,149]]] },
      { id: '51', roomNumber: 'ISE 101', name: 'ISE 101', type: 'Classroom', assignable: true, department: 'Information Security', usedFor: 'VTU RESEARCH CENTRE',
        points: [[438,9],[512,9],[512,147],[438,147]] },
      { id: '52', roomNumber: 'CSE 102', name: 'CSE 102', type: 'Classroom', assignable: true, department: 'Computer Science Engineering', usedFor: 'CLASSROOM',
        points: [[410,149],[511,149],[511,243],[410,243]] },
      { id: '53', roomNumber: 'ISE 103', name: 'ISE 103', type: 'Classroom', assignable: true, department: 'Information Security', usedFor: 'CLASSROOM',
        points: [[412,242],[510,243],[514,379],[440,379],[438,347],[409,319]] },
      { id: '54', roomNumber: 'ISE 104', name: 'ISE 104', type: 'Staff Room', assignable: true, department: 'Information Security', usedFor: 'STAFF ROOM',
        points: [[369,370],[433,370],[433,486],[369,486]] },
      { id: '58', roomNumber: null, name: 'RESTROOM', type: 'Facilities', assignable: false, department: null, usedFor: 'MENS RESTROOM',
        points: [[18,109],[56,109],[56,261],[18,261]] }
      ]
    },
    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/19/floor2-19.png',
      imageWidth: 535, imageHeight: 463,
      rooms: [
      { id: '59', roomNumber: 'ISE 201', name: 'ISE 201', type: 'HoD Room', assignable: true, department: 'Information Security', usedFor: 'HOD CABIN/ DEPT. OFF',
        points: [[429,14],[508,14],[508,155],[429,155]] },
      { id: '67', roomNumber: 'ISE 209', name: 'ISE 209', type: 'Classroom', assignable: true, department: 'Information Security', usedFor: 'CLASSROOM',
        points: [[283,15],[363,15],[363,151],[283,151]] },
      { id: '66', roomNumber: 'ISE 208', name: 'ISE 208', type: 'Classroom', assignable: true, department: 'Information Security', usedFor: 'CLASSROOM',
        points: [[197,14],[280,14],[280,152],[197,152]] },
      { id: '64', roomNumber: 'ISE 206', name: 'ISE 206', type: 'Lab', assignable: true, department: 'Information Security', usedFor: 'LABORATORY',
        points: [[29,14],[110,14],[110,241],[29,241]] },
      { id: '65', roomNumber: 'ISE 207', name: 'ISE 207', type: 'Lab', assignable: true, department: 'Information Security', usedFor: 'LABORATORY',
        points: [[112,14],[194,14],[194,221],[112,221]] },
      { id: '63', roomNumber: 'ISE 205', name: 'ISE 205', type: 'Classroom', assignable: true, department: 'Information Security', usedFor: 'CLASSROOM',
        points: [[[28,246],[164,246],[164,385],[28,385]],[[145,247],[192,247],[192,353],[145,353]],[[193,246],[267,246],[267,382],[193,382]],[[166,354],[209,354],[209,385],[166,385]]] },
      { id: '60', roomNumber: 'ISE 202', name: 'ISE 202', type: 'Lab', assignable: true, department: 'Information Security', usedFor: 'LABORATORY',
        points: [[268,244],[358,244],[358,384],[268,384]] },
      { id: '62', roomNumber: 'ISE 204', name: 'ISE 204', type: 'Staff Room', assignable: true, department: 'Information Security', usedFor: 'BOARD ROOM/ STAFF ROOM',
        points: [[398,155],[397,324],[430,352],[430,382],[510,385],[508,156]] }
      ]
    },
    {
      floor: 3, label: '3rd Floor', digitized: true,
      backgroundImage: 'floorplans/19/floor3-19.png',
      imageWidth: 535, imageHeight: 514,
      rooms: [
      { id: '77', roomNumber: 'CSE 309', name: 'CSE 309', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[16,39],[188,39],[188,196],[16,196]] },
      { id: '76', roomNumber: 'ISE 308', name: 'ISE 308', type: 'Lab', assignable: true, department: 'Information Security', usedFor: 'LABORATORY',
        points: [[187,38],[358,38],[358,197],[187,197]] },
      { id: '75', roomNumber: 'CSE 307', name: 'CSE 307', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[13,199],[140,199],[140,303],[13,303]] },
      { id: '73', roomNumber: 'CSE 305', name: 'CSE 305', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[185,307],[262,307],[262,457],[185,457]] },
      { id: '72', roomNumber: 'CSE 304', name: 'CSE 304', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[264,307],[350,307],[350,455],[264,455]] },
      { id: '71', roomNumber: 'CSE 303', name: 'CSE 303', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[354,306],[508,306],[508,458],[354,458]] },
      { id: '74', roomNumber: 'CSE 306', name: 'CSE 306', type: 'Office', assignable: true, department: 'Computer Science Engineering', usedFor: 'DEPT. OFFICE',
        points: [[21,307],[178,307],[178,457],[21,457]] },
      { id: '78', roomNumber: 'CSE 301', name: 'CSE 301', type: 'Staff Room', assignable: true, department: 'Computer Science Engineering', usedFor: 'STAFF ROOM',
        points: [[[428,41],[507,41],[507,209],[428,209]],[[427,200],[474,200],[474,229],[427,229]]] },
      { id: '70', roomNumber: 'CSE 302', name: 'CSE 302', type: 'Library', assignable: true, department: 'Computer Science Engineering', usedFor: 'LIBRARY',
        points: [[[426,234],[503,234],[503,305],[426,305]],[[478,211],[506,211],[506,263],[478,263]]] }
      ]
    },
    {
      floor: 4, label: '4th Floor', digitized: true,
      backgroundImage: 'floorplans/19/floor4-19.png',
      imageWidth: 535, imageHeight: 430,
      rooms: [
      { id: '84', roomNumber: 'CSE 406', name: 'CSE 406', type: 'Classroom', assignable: true, department: 'Computer Science Engineering', usedFor: 'CLASSROOM',
        points: [[36,20],[197,20],[197,156],[36,156]] },
      { id: '85', roomNumber: 'CSE 407', name: 'CSE 407', type: 'Lab', assignable: true, department: 'Computer Science Engineering', usedFor: 'LABORATORY',
        points: [[201,21],[368,21],[368,155],[201,155]] },
      { id: '80', roomNumber: 'CSE 402', name: 'CSE 402', type: 'Staff Room', assignable: true, department: 'Computer Science Engineering', usedFor: 'STAFF ROOM',
        points: [[368,247],[510,247],[510,380],[368,380]] },
      { id: '81', roomNumber: 'ISE 403', name: 'ISE 403', type: 'Lab', assignable: true, department: 'Information Security', usedFor: 'LABORATORY',
        points: [[200,249],[364,249],[364,377],[200,377]] },
      { id: '82', roomNumber: 'CSE 404', name: 'CSE 404', type: 'Classroom', assignable: true, department: 'Computer Science Engineering', usedFor: 'CLASSROOM',
        points: [[33,249],[196,249],[196,377],[33,377]] },
      { id: '83', roomNumber: 'CSE 405', name: 'CSE 405', type: 'Facilities', assignable: false, department: null, usedFor: 'UPS ROOM',
        points: [[34,160],[158,160],[158,248],[34,248]] },
      { id: '79', roomNumber: 'CSE 401', name: 'CSE 401', type: 'Research Center', assignable: true, department: 'Computer Science Engineering', usedFor: 'VTU RESEARCH CENTER',
        points: [[436,18],[512,18],[512,247],[436,247]] }
      ]
    },
    ]
  },

  '22':{
    alias: 'Medical Electronics Block',
    depts: ['Medical Electronics', 'Electronics and Instrumentation', 'Computer Science and Data Science'],
    deptColors: {
      'Unassigned':                            '#b0aa9f',
      'Medical Electronics':                   '#1616bf',
      'Electronics and Instrumentation':       '#16a34a',
      'Computer Science and Data Science':     '#ca8a04',

    },
    floors: [
    {
      floor: 0, label: 'Ground Floor', digitized: true,
      backgroundImage: 'floorplans/22/floor0-22.png',
      //imageWidth: 343, imageHeight: 540,
      rooms: [
      { id: '338', roomNumber: 'EI-006', newRoomNumber: 'EI-LAB6', name: 'EI--LAB6', type: 'Lab', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'LABORATORY', remarks: 'LABS',
        points: [[22,306],[142,306],[142,415],[22,415]] },
      { id: '337', roomNumber: 'EI-005', newRoomNumber: 'EI-LAB5', name: 'EI-LAB5', type: 'Lab', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'LABORATORY', remarks: 'LABS',
        points: [[22,196],[143,196],[143,304],[22,304]] },
      { id: '336', roomNumber: 'EI-004', newRoomNumber: 'EI-LAB4', name: 'EI-LAB4', type: 'Lab', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'LABORATORY', remarks: 'LABS',
        points: [[23,85],[144,85],[144,193],[23,193]] },
      { id: '7', roomNumber: 'EI-007', newRoomNumber: 'EI-RR', name: 'EI-RR', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM',
        points: [[22,23],[187,23],[187,84],[22,84]] },
      { id: '335', roomNumber: 'EI-003', newRoomNumber: 'EI-LAB3', name: 'EI-LAB3', type: 'Lab', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'LABORATORY', remarks: 'LABS',
        points: [[186,197],[308,197],[308,313],[186,313]] },
      { id: '334', roomNumber: 'EI-002', newRoomNumber: 'EI-LAB2', name: 'EI-LAB2', type: 'Lab', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'LABORATORY', remarks: 'LABS',
        points: [[185,315],[309,315],[309,418],[185,418]] },
      { id: '333', roomNumber: 'EI-001', newRoomNumber: 'EI-LAB1', name: 'EI-LAB1', type: 'Lab', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'LABORATORY', remarks: 'LABS',
        points: [[185,419],[309,419],[309,487],[185,487]] }
      ]
    },
    {
      floor: 1, label: '1st Floor', digitized: true,
      backgroundImage: 'floorplans/22/floor1-22.png',
      //imageWidth: 309, imageHeight: 539,
      rooms: [
      { id: '343', roomNumber: 'EI-103', newRoomNumber: 'EI-SR', name: 'EI-SR', type: 'Staff Room', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'FACULTY ROOM', remarks: 'STAFF ROOM',
        points: [[173,187],[295,187],[295,304],[173,304]] },
      { id: '342', roomNumber: 'EI-102', newRoomNumber: 'EI-BR/LIB', name: 'EI-BR/LIB', type: 'Library', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'LIBRARY', remarks: 'Dept. Library EIE-102 A  Board Room EIE-102 B',
        points: [[171,305],[295,305],[295,407],[171,407]] },
      { id: '341', roomNumber: 'EI-101', newRoomNumber: 'EI-HoD', name: 'EI-HoD', type: 'HoD ROOM', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'HoD ROOM',
        points: [[172,407],[297,407],[297,480],[172,480]] },
      { id: '344', roomNumber: 'EI-104', newRoomNumber: 'EI-CR', name: 'EI-CR', type: 'Classroom', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'CLASSROOM',
        points: [[6,296],[129,296],[129,408],[6,408]] },
      { id: '345', roomNumber: 'EI-105', newRoomNumber: 'EI-CR1', name: 'EI-CR1', type: 'Classroom', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'CLASSROOM',
        points: [[5,184],[129,184],[129,295],[5,295]] },
      { id: '346', roomNumber: 'EI-106', newRoomNumber: 'EI-CR2', name: 'EI-CR2', type: 'Classroom', assignable: true, department: 'Electronics and Instrumentation', usedFor: 'TUTORIAL ROOM',
        points: [[7,74],[130,74],[130,182],[7,182]] },
      { id: '347', roomNumber: 'EI-107', newRoomNumber: 'EI-RR', name: 'EI-RR', type: 'Facilities', assignable: false, department: null, usedFor: 'RESTROOM', remarks: 'RESTROOM (STAFF)',
        points: [[6,10],[173,10],[173,75],[6,75]] }
      ]
    },
    {
      floor: 2, label: '2nd Floor', digitized: true,
      backgroundImage: 'floorplans/22/floor2-22.png',
      //imageWidth: 318, imageHeight: 546,
      rooms: [
      { id: '353', roomNumber: 'MD 205', newRoomNumber: 'MD-RR', name: 'MD-RR', type: 'Facilities', assignable: false, department: null,
        points: [[9,8],[180,8],[180,76],[9,76]] },
      { id: '352', roomNumber: 'MD-206', newRoomNumber: 'MD-CR1', name: 'MD-CR1', type: 'Classroom', assignable: true, department: 'Medical Electronics', usedFor: 'CLASSROOM',
        points: [[9,77],[137,77],[137,188],[9,188]] },
      { id: '354', roomNumber: 'MD 207', newRoomNumber: 'MD CR2', name: 'MD CR2', type: 'Classroom', assignable: true, department: 'Medical Electronics', usedFor: 'CLASSROOM',
        points: [[10,191],[136,191],[136,301],[10,301]] },
      { id: '356', roomNumber: 'MD 208', newRoomNumber: 'MD CR3', name: 'MD CR3', type: 'Classroom', assignable: true, department: 'Medical Electronics', usedFor: 'CLASSROOM',
        points: [[9,302],[136,302],[136,414],[9,414]] },
      { id: '355', roomNumber: 'MD 204', newRoomNumber: 'MD-LAB2', name: 'MD-LAB2', type: 'Lab', assignable: true, department: 'Medical Electronics', usedFor: 'Centre for Medical Electronics & Computational Intelligence (CMECI)',
        points: [[180,187],[305,187],[305,240],[180,240]] },
      { id: '351', roomNumber: 'MD 203', newRoomNumber: 'MD LAB-1', name: 'MD LAB1', type: 'Lab', assignable: true, department: 'Medical Electronics', usedFor: 'INTERDISCIPLINARY RESEARCH LAB',
        points: [[179,239],[305,239],[305,311],[179,311]] },
      { id: '350', roomNumber: 'MD 202', newRoomNumber: 'MD-SR', name: 'MD-SR', type: 'Staff Room', assignable: true, department: 'Medical Electronics', usedFor: 'STAFF ROOM',
        points: [[179,312],[306,312],[306,413],[179,413]] },
      { id: '349', roomNumber: 'MD 201', newRoomNumber: 'MD-HoD/OFF', name: 'MD-HoD/OFF', type: 'Office', assignable: true, department: 'Medical Electronics', usedFor: 'HoD CHAMBER & DEPARTMENT OFFICE',
        points: [[179,414],[305,414],[305,485],[179,485]] }
      ]
    },
    {
      floor: 3, label: '3rd Floor', digitized: true,
      backgroundImage: 'floorplans/22/floor3-22.png',
      //imageWidth: 318, imageHeight: 543,
      rooms: [
      { id: '361', roomNumber: 'MD 304', newRoomNumber: 'MD', name: 'MD', type: 'Innovation Space', assignable: true, department: 'Medical Electronics', usedFor: 'Screening Room / Innovation space',
        points: [[9,8],[180,8],[180,76],[9,76]] },
      { id: '362', roomNumber: 'MD-305', newRoomNumber: 'MD-LAB5', name: 'MD-LAB5', type: 'Lab', assignable: true, department: 'Medical Electronics', usedFor: 'LABORATORY',
        points: [[9,77],[137,77],[137,188],[9,188]] },
      { id: '363', roomNumber: 'MD 306', newRoomNumber: 'MD LAB6', name: 'MD LAB6', type: 'Lab', assignable: true, department: 'Medical Electronics', usedFor: 'LABORATORY',
        points: [[10,191],[136,191],[136,301],[10,301]] },
      { id: '364', roomNumber: 'MD 307', newRoomNumber: 'MD LAB7', name: 'MD LAB7', type: 'Lab', assignable: true, department: 'Medical Electronics', usedFor: 'LABORATORY',
        points: [[9,302],[136,302],[136,414],[9,414]] },
      { id: '360', roomNumber: 'MD 303', newRoomNumber: 'MD LAB4', name: 'MD LAB4', type: 'Lab', assignable: true, department: 'Medical Electronics', usedFor: 'LABORATORY',
        points: [[175,186],[302,186],[302,309],[175,309]] },
      { id: '359', roomNumber: 'MD 302', newRoomNumber: 'MD LAB3', name: 'MD LAB3', type: 'Lab', assignable: true, department: 'Medical Electronics', usedFor: 'LABORATORY',
        points: [[176,309],[302,309],[302,410],[176,410]] },
      { id: '358', roomNumber: 'MD 301', newRoomNumber: 'MD-BR', name: 'MD-BR', type: 'Board Room', assignable: true, department: 'Medical Electronics', usedFor: 'Board Room',
        points: [[176,411],[302,411],[302,486],[176,486]] }
      ]
    },
    {
      floor: 4, label: '4th Floor', digitized: true,
      backgroundImage: 'floorplans/22/floor4-22.png',
      //imageWidth: 319, imageHeight: 538,
      rooms: [
      { id: '373', roomNumber: 'CSD 408', newRoomNumber: 'CSD-RR', name: 'CSD-RR', type: 'Facilities', assignable: false, department: null, usedFor: 'Screening Room / Innovation space',
        points: [[9,8],[180,8],[180,76],[9,76]] },
      { id: '369', roomNumber: 'CSD 404', newRoomNumber: 'CSD-SR', name: 'CSD-SR', type: 'Staff Room', assignable: true, department: 'Computer Science and Data Science', usedFor: 'STAFF ROOM', remarks: '8 MEMBERS',
        points: [[179,185],[304,185],[304,236],[179,236]] },
      { id: '370', roomNumber: 'CSD 405', newRoomNumber: 'CSD-LAB4', name: 'CSD-LAB4', type: 'Lab', assignable: true, department: 'Computer Science and Data Science', usedFor: 'LABORATORY', remarks: 'Project work, consultancy work & R& D work (9 systems)',
        points: [[179,236],[302,236],[302,306],[179,306]] },
      { id: '371', roomNumber: 'CSD 406', newRoomNumber: 'CSD CR1', name: 'CSD CR1', type: 'Classroom', assignable: true, department: 'Computer Science and Data Science', usedFor: '3rd Semester and 7th Semester  Tutorial 1 (70 capacitor)',
        points: [[178,307],[303,307],[303,407],[178,407]] },
      { id: '372', roomNumber: 'CSD 407', newRoomNumber: 'CSD-HoD ROOM', name: 'CSD-HoD ROOM/DEPT.OFF', type: 'Office', assignable: true, department: 'Computer Science and Data Science', usedFor: 'Front Office and HoD Room',
        points: [[178,407],[302,407],[302,476],[178,476]] },
      { id: '368', roomNumber: 'CSD 403', newRoomNumber: 'CSD-LAB3', name: 'CSD-LAB3', type: 'Lab', assignable: true, department: 'Computer Science and Data Science', usedFor: 'LABORATORY', remarks: 'Design Thinking & UX lab C # & .Net Lab',
        points: [[11,76],[136,76],[136,187],[11,187]] },
      { id: '367', roomNumber: 'CSD 402', newRoomNumber: 'CSD-LAB2', name: 'CSD-LAB2', type: 'Lab', assignable: true, department: 'Computer Science and Data Science', usedFor: 'LABORATORY', remarks: 'Java Programming lab, AI & ML lab, Agentic AI Lab(23 Systems)',
        points: [[11,188],[136,188],[136,296],[11,296]] },
      { id: '366', roomNumber: 'CSD 401', newRoomNumber: 'CSD LAB1', name: 'CSD-LAB1', type: 'Lab', assignable: true, department: 'Computer Science and Data Science', usedFor: 'LABORATORY', remarks: 'Data Structures using C Lab Computer Networks Lab Digital Security Lab (23 Systems)',
        points: [[11,299],[137,299],[137,407],[11,407]] },
      { id: '374', roomNumber: 'CSD-409', name: 'Server Room', type: 'Facilities', assignable: false, department: null,
        points: [[138,76],[160,76],[160,119],[138,119]] }
      ]
    },
    ]
  }
};